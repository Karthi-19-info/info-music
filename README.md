# MusicStream - Spotify-like Music Player

A simple, dynamic music streaming website built with HTML, CSS, JavaScript, and Supabase.

## Features

### User Side
- **Dynamic Song Display**: All songs loaded from Supabase database
- **Music Player**: Play/pause, next, previous controls
- **Progress Bar**: Track playback progress with seek functionality
- **Volume Control**: Adjustable volume slider
- **Search**: Search songs by title, artist, or album
- **Responsive Design**: Works on mobile and desktop
- **Album Art**: Display cover images for each song

### Admin Side
- **Add Songs**: Simple form to add new songs to the database
- **Edit Songs**: Modify existing song details
- **Delete Songs**: Remove songs from the database
- **Real-time Updates**: Changes appear immediately on the user side

## Project Structure

```
info music/
├── index.html          # Main player page
├── admin.html          # Admin management page
├── styles.css          # Dark theme styling
├── user.js             # User-side functionality
├── admin.js            # Admin-side functionality
├── supabase_setup.sql  # Database setup script
└── README.md           # This file
```

## Setup Instructions

### 1. Supabase Database Setup

1. Go to your Supabase project dashboard: https://app.supabase.com
2. Navigate to the **SQL Editor** in the left sidebar
3. Copy and paste the contents of `supabase_setup.sql`
4. Click **Run** to execute the SQL script

This will create the `songs` table with the following structure:
- `id` (UUID, primary key)
- `title` (text)
- `artist` (text)
- `album` (text)
- `cover_url` (text)
- `audio_url` (text)
- `created_at` (timestamp)

### 2. Configure Supabase Credentials

The project is already configured with your Supabase credentials:
- **Project URL**: `https://tadqtnobkblnmvetfknn.supabase.co`
- **Publishable Key**: `sb_publishable_ucHGtMEdS-OA0-KAc295GQ_swwB2pxP`

These are pre-configured in both `user.js` and `admin.js`.

### 3. Run the Project

Since this is a static HTML/CSS/JavaScript project, you can run it in several ways:

#### Option A: Direct File Opening
Simply open `index.html` in your web browser.

#### Option B: Local Server (Recommended)
Using Python:
```bash
python -m http.server 8000
```

Using Node.js (if you have http-server installed):
```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

#### Option C: VS Code Live Server
If using VS Code, install the "Live Server" extension and right-click on `index.html` → "Open with Live Server".

### 4. Adding Songs

1. Navigate to the admin page by clicking the **Admin** button or going to `admin.html`
2. Fill in the song details:
   - **Song Title**: The name of the song
   - **Artist**: The artist name
   - **Album**: The album name
   - **Cover Image URL**: URL to the album cover image
   - **Cloudinary Audio URL**: URL to the audio file (e.g., from Cloudinary)
3. Click **Add Song**

Example Cloudinary Audio URL format:
```
https://res.cloudinary.com/yttor7j5/video/upload/v1787637315/jayjen-let-me-go.mp3
```

### 5. Using the Player

1. Songs will automatically appear in the main player view
2. Click on any song card to play it
3. Use the player controls at the bottom:
   - **⏮ Previous**: Go to the previous song
   - **▶/⏸ Play/Pause**: Toggle playback
   - **⏭ Next**: Go to the next song
   - **Progress Bar**: Click or drag to seek
   - **Volume Slider**: Adjust volume
4. Use the search bar to filter songs by title, artist, or album

## Security Notes

⚠️ **Important**: This project uses the Supabase publishable key and has permissive RLS policies for demonstration purposes. For production:

1. **Implement Authentication**: Add user authentication to restrict admin access
2. **Restrict RLS Policies**: Update policies to only allow authenticated users to modify data
3. **Use Environment Variables**: Store credentials in environment variables, not in code
4. **Add Input Validation**: Validate all user inputs on both client and server side
5. **Rate Limiting**: Implement rate limiting to prevent abuse

## Customization

### Changing Colors
Edit `styles.css` to customize the color scheme. The main green accent color is `#1db954`.

### Adding More Fields
To add additional fields to songs:
1. Add the column to the Supabase table via SQL Editor
2. Update the form fields in `admin.html`
3. Update the JavaScript in `admin.js` to handle the new fields
4. Update the display in `user.js` if you want to show the new information

### Custom Audio Sources
While the example uses Cloudinary, you can use any audio URL that supports CORS, including:
- Cloudinary
- AWS S3
- Google Cloud Storage
- Any other hosting service

## Troubleshooting

### Songs not loading
- Check browser console for errors (F12 → Console)
- Verify Supabase credentials are correct
- Ensure the songs table exists in your Supabase project
- Check that RLS policies allow read access

### Audio not playing
- Verify the audio URL is accessible
- Check browser console for CORS errors
- Ensure the audio format is supported by your browser
- Try the audio URL directly in a new tab

### Admin functions not working
- Verify RLS policies allow insert/update/delete
- Check browser console for error messages
- Ensure you're using the correct Supabase project

## Browser Compatibility

This project works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

This is a demonstration project. Feel free to modify and use it for learning purposes.