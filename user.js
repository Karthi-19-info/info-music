// Supabase configuration
const SUPABASE_URL = 'https://tadqtnobkblnmvetfknn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ucHGtMEdS-OA0-KAc295GQ_swwB2pxP';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Audio player and state
const audioPlayer = document.getElementById('audioPlayer');
let songs = [];
let currentSongIndex = -1;
let isPlaying = false;

// DOM elements
const songsGrid = document.getElementById('songsGrid');
const searchInput = document.getElementById('searchInput');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const volumeBar = document.getElementById('volumeBar');
const currentTimeSpan = document.getElementById('currentTime');
const durationSpan = document.getElementById('duration');
const currentCover = document.getElementById('currentCover');
const currentTitle = document.getElementById('currentTitle');
const currentArtist = document.getElementById('currentArtist');

// Load songs from Supabase
async function loadSongs() {
    try {
        songsGrid.innerHTML = '<div class="loading">Loading songs...</div>';
        
        const { data, error } = await supabase
            .from('songs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        songs = data;
        displaySongs(songs);
    } catch (error) {
        console.error('Error loading songs:', error);
        songsGrid.innerHTML = `<div class="error">Error loading songs: ${error.message}</div>`;
    }
}

// Display songs in the grid
function displaySongs(songsToDisplay) {
    if (songsToDisplay.length === 0) {
        songsGrid.innerHTML = '<div class="loading">No songs found</div>';
        return;
    }

    songsGrid.innerHTML = songsToDisplay.map((song, index) => `
        <div class="song-card ${currentSongIndex === songs.indexOf(song) && isPlaying ? 'playing' : ''}" 
             onclick="playSong(${songs.indexOf(song)})">
            <img src="${song.cover_url}" alt="${song.title}" class="song-cover" 
                 onerror="this.src='https://via.placeholder.com/200?text=No+Cover'">
            <div class="song-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
                <p>${song.album}</p>
            </div>
        </div>
    `).join('');
}

// Play a specific song
function playSong(index) {
    if (index < 0 || index >= songs.length) return;

    currentSongIndex = index;
    const song = songs[index];

    audioPlayer.src = song.audio_url;
    audioPlayer.play();
    isPlaying = true;

    updatePlayerUI();
    displaySongs(songs); // Refresh to show playing state
}

// Update player UI
function updatePlayerUI() {
    if (currentSongIndex >= 0 && currentSongIndex < songs.length) {
        const song = songs[currentSongIndex];
        currentCover.src = song.cover_url;
        currentCover.onerror = () => { currentCover.src = 'https://via.placeholder.com/60?text=No+Cover'; };
        currentTitle.textContent = song.title;
        currentArtist.textContent = song.artist;
        playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
    }
}

// Toggle play/pause
function togglePlayPause() {
    if (currentSongIndex < 0) {
        if (songs.length > 0) {
            playSong(0);
        }
        return;
    }

    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
    } else {
        audioPlayer.play();
        isPlaying = true;
    }

    playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
    displaySongs(songs);
}

// Play previous song
function playPrevious() {
    if (songs.length === 0) return;
    
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
}

// Play next song
function playNext() {
    if (songs.length === 0) return;
    
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
}

// Format time in MM:SS
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update progress bar
function updateProgress() {
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.value = percent || 0;
    currentTimeSpan.textContent = formatTime(audioPlayer.currentTime);
    durationSpan.textContent = formatTime(audioPlayer.duration);
}

// Seek to position
function seek(e) {
    const percent = e.target.value;
    audioPlayer.currentTime = (percent / 100) * audioPlayer.duration;
}

// Set volume
function setVolume(e) {
    audioPlayer.volume = e.target.value / 100;
}

// Search songs
function searchSongs(e) {
    const query = e.target.value.toLowerCase();
    
    if (query === '') {
        displaySongs(songs);
        return;
    }

    const filtered = songs.filter(song => 
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        song.album.toLowerCase().includes(query)
    );
    
    displaySongs(filtered);
}

// Event listeners
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', playPrevious);
nextBtn.addEventListener('click', playNext);
progressBar.addEventListener('input', seek);
volumeBar.addEventListener('input', setVolume);
searchInput.addEventListener('input', searchSongs);

audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', playNext);
audioPlayer.addEventListener('loadedmetadata', () => {
    durationSpan.textContent = formatTime(audioPlayer.duration);
});

// Handle audio play/pause state changes
audioPlayer.addEventListener('play', () => {
    isPlaying = true;
    playPauseBtn.textContent = '⏸';
    displaySongs(songs);
});

audioPlayer.addEventListener('pause', () => {
    isPlaying = false;
    playPauseBtn.textContent = '▶';
    displaySongs(songs);
});

// Initialize
loadSongs();