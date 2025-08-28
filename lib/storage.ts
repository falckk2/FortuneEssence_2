import AWS from 'aws-sdk';

// Configure DigitalOcean Spaces (S3-compatible)
const spacesEndpoint = new AWS.Endpoint(process.env.DO_SPACES_ENDPOINT!);
const s3 = new AWS.S3({
  endpoint: spacesEndpoint,
  accessKeyId: process.env.DO_SPACES_KEY!,
  secretAccessKey: process.env.DO_SPACES_SECRET!,
  region: process.env.DO_SPACES_REGION || 'nyc3',
  s3ForcePathStyle: false,
  signatureVersion: 'v4'
});

export interface UploadResult {
  url: string;
  key: string;
  cdnUrl: string;
}

export async function uploadToSpaces(
  file: Buffer,
  fileName: string,
  contentType: string
): Promise<UploadResult> {
  const key = `products/${Date.now()}-${fileName}`;
  
  const params = {
    Bucket: process.env.DO_SPACES_BUCKET!,
    Key: key,
    Body: file,
    ContentType: contentType,
    ACL: 'public-read',
    CacheControl: 'max-age=31536000' // 1 year cache
  };

  try {
    const result = await s3.upload(params).promise();
    
    // Generate CDN URL
    const cdnUrl = process.env.DO_SPACES_CDN_ENDPOINT 
      ? `${process.env.DO_SPACES_CDN_ENDPOINT}/${key}`
      : result.Location;

    return {
      url: result.Location,
      key: key,
      cdnUrl: cdnUrl
    };
  } catch (error) {
    console.error('Upload to DigitalOcean Spaces failed:', error);
    throw new Error('Failed to upload image');
  }
}

export async function deleteFromSpaces(key: string): Promise<void> {
  const params = {
    Bucket: process.env.DO_SPACES_BUCKET!,
    Key: key
  };

  try {
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error('Delete from DigitalOcean Spaces failed:', error);
    throw new Error('Failed to delete image');
  }
}
