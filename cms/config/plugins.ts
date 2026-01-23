export default ({ env }) => {
  // En production Docker, utiliser le réseau interne 'minio:9000'
  // En développement local, utiliser 'localhost:9000'
  const isProduction = env('NODE_ENV') === 'production';

  return {
    upload: {
      config: {
        provider: 'aws-s3',
        providerOptions: {
          baseUrl: env('AWS_CDN_URL', `http://localhost:9000/${env('AWS_BUCKET', 'strapi-uploads')}`),
          s3Options: {
            credentials: {
              accessKeyId: env('AWS_ACCESS_KEY_ID', 'minioadmin'),
              secretAccessKey: env('AWS_SECRET_ACCESS_KEY', 'minioadmin'),
            },
            region: env('AWS_REGION', 'us-east-1'),
            endpoint: isProduction 
              ? env('AWS_ENDPOINT', 'http://minio:9000')
              : env('AWS_ENDPOINT', 'http://localhost:9000'),
            forcePathStyle: true,
            tls: false,
            bucketEndpoint: false,
          },
          params: {
            Bucket: env('AWS_BUCKET', 'strapi-uploads'),
          },
        },
        sizeLimit: 10 * 1024 * 1024, // 10MB
        mimeTypes: [
          'image/jpeg',
          'image/png',
          'image/gif',
          'image/svg+xml',
          'image/webp',
          'application/pdf',
        ],
      },
    },
  };
};

