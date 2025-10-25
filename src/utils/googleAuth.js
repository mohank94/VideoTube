// TODO: Replace with your actual Google OAuth Client ID from Google Cloud Console
const CLIENT_ID = 'YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com';
// TODO: Replace with your actual redirect URI registered in Google Cloud Console
const REDIRECT_URI = 'http://localhost:3000';

export function getGoogleAuthUrl() {
  const scope = [
    'https://www.googleapis.com/auth/drive.file',
    'profile',
    'email'
  ].join(' ');
  return (
    `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&response_type=token` +
    `&scope=${encodeURIComponent(scope)}` +
    `&include_granted_scopes=true`
  );
}

export function getAccessTokenFromUrl() {
  const hash = window.location.hash;
  if (!hash) return null;
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  return params.get('access_token');
}
