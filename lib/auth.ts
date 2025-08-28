import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query, queryOne } from './db';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
  email_verified: boolean;
  created_at: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
  iat?: number;
  exp?: number;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

export async function getUserById(id: number): Promise<User | null> {
  return queryOne<User>(
    'SELECT id, email, first_name, last_name, phone, address_line1, address_line2, city, state, postal_code, country, email_verified, created_at FROM customers WHERE id = ?',
    [id]
  );
}

export async function getUserByEmail(email: string): Promise<User & { password_hash: string } | null> {
  return queryOne<User & { password_hash: string }>(
    'SELECT id, email, password_hash, first_name, last_name, phone, address_line1, address_line2, city, state, postal_code, country, email_verified, created_at FROM customers WHERE email = ?',
    [email]
  );
}

export async function createUser(userData: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}): Promise<User> {
  const hashedPassword = await hashPassword(userData.password);
  
  const result = await query(
    `INSERT INTO customers (email, password_hash, first_name, last_name, phone) 
     VALUES (?, ?, ?, ?, ?)`,
    [userData.email, hashedPassword, userData.first_name, userData.last_name, userData.phone || null]
  );

  const userId = (result as any).insertId;
  const user = await getUserById(userId);
  
  if (!user) {
    throw new Error('Failed to create user');
  }
  
  return user;
}

export async function authenticateUser(email: string, password: string): Promise<User | null> {
  const user = await getUserByEmail(email);
  
  if (!user) {
    return null;
  }
  
  const isValidPassword = await verifyPassword(password, user.password_hash);
  
  if (!isValidPassword) {
    return null;
  }
  
  // Remove password_hash from returned user object
  const { password_hash, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export async function getUserFromRequest(request: NextRequest): Promise<User | null> {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const token = authHeader.substring(7);
  const payload = verifyToken(token);
  
  if (!payload) {
    return null;
  }
  
  return getUserById(payload.userId);
}

export function generateSecureToken(): string {
  const crypto = require('crypto');
  return crypto.randomBytes(32).toString('hex');
}
