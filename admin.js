// Supabase configuration
const SUPABASE_URL = 'https://tadqtnobkblnmvetfknn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ucHGtMEdS-OA0-KAc295GQ_swwB2pxP';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// DOM elements
const addSongForm = document.getElementById('addSongForm');
const adminSongsList = document.getElementById('adminSongsList');
const editModal = document.getElementById('editModal');
const editSongForm = document.getElementById('editSongForm');
const closeModal = document.querySelector('.close');

// Load songs for admin
async function loadAdminSongs() {
    try {
        adminSongsList.innerHTML = '<div class="loading">Loading songs...</div>';
        
        const { data, error } = await supabase
            .from('songs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        displayAdminSongs(data);
    } catch (error) {
        console.error('Error loading songs:', error);
        adminSongsList.innerHTML = `<div class="error">Error loading songs: ${error.message}</div>`;
    }
}

// Display songs in admin list
function displayAdminSongs(songs) {
    if (songs.length === 0) {
        adminSongsList.innerHTML = '<div class="loading">No songs found. Add your first song!</div>';
        return;
    }

    adminSongsList.innerHTML = songs.map(song => `
        <div class="admin-song-item">
            <div class="admin-song-info">
                <img src="${song.cover_url}" alt="${song.title}" class="admin-song-cover"
                     onerror="this.src='https://via.placeholder.com/50?text=No+Cover'">
                <div class="admin-song-details">
                    <h4>${song.title}</h4>
                    <p>${song.artist} - ${song.album}</p>
                </div>
            </div>
            <div class="admin-song-actions">
                <button class="edit-btn" onclick="openEditModal(${song.id})">Edit</button>
                <button class="delete-btn" onclick="deleteSong(${song.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Add new song
async function addSong(e) {
    e.preventDefault();

    const newSong = {
        title: document.getElementById('title').value,
        artist: document.getElementById('artist').value,
        album: document.getElementById('album').value,
        cover_url: document.getElementById('coverUrl').value,
        audio_url: document.getElementById('audioUrl').value
    };

    try {
        const { data, error } = await supabase
            .from('songs')
            .insert([newSong])
            .select();

        if (error) throw error;

        // Clear form
        addSongForm.reset();
        
        // Show success message
        showMessage('Song added successfully!', 'success');
        
        // Reload songs list
        loadAdminSongs();
    } catch (error) {
        console.error('Error adding song:', error);
        showMessage(`Error adding song: ${error.message}`, 'error');
    }
}

// Delete song
async function deleteSong(id) {
    if (!confirm('Are you sure you want to delete this song?')) return;

    try {
        const { error } = await supabase
            .from('songs')
            .delete()
            .eq('id', id);

        if (error) throw error;

        showMessage('Song deleted successfully!', 'success');
        loadAdminSongs();
    } catch (error) {
        console.error('Error deleting song:', error);
        showMessage(`Error deleting song: ${error.message}`, 'error');
    }
}

// Open edit modal
async function openEditModal(id) {
    try {
        const { data, error } = await supabase
            .from('songs')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;

        // Populate form
        document.getElementById('editId').value = data.id;
        document.getElementById('editTitle').value = data.title;
        document.getElementById('editArtist').value = data.artist;
        document.getElementById('editAlbum').value = data.album;
        document.getElementById('editCoverUrl').value = data.cover_url;
        document.getElementById('editAudioUrl').value = data.audio_url;

        // Show modal
        editModal.style.display = 'block';
    } catch (error) {
        console.error('Error loading song for edit:', error);
        showMessage(`Error loading song: ${error.message}`, 'error');
    }
}

// Close edit modal
function closeEditModal() {
    editModal.style.display = 'none';
}

// Update song
async function updateSong(e) {
    e.preventDefault();

    const id = document.getElementById('editId').value;
    const updatedSong = {
        title: document.getElementById('editTitle').value,
        artist: document.getElementById('editArtist').value,
        album: document.getElementById('editAlbum').value,
        cover_url: document.getElementById('editCoverUrl').value,
        audio_url: document.getElementById('editAudioUrl').value
    };

    try {
        const { error } = await supabase
            .from('songs')
            .update(updatedSong)
            .eq('id', id);

        if (error) throw error;

        closeEditModal();
        showMessage('Song updated successfully!', 'success');
        loadAdminSongs();
    } catch (error) {
        console.error('Error updating song:', error);
        showMessage(`Error updating song: ${error.message}`, 'error');
    }
}

// Show message
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;
    
    const adminSection = document.querySelector('.admin-section');
    adminSection.insertBefore(messageDiv, adminSection.firstChild);

    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Event listeners
addSongForm.addEventListener('submit', addSong);
editSongForm.addEventListener('submit', updateSong);
closeModal.addEventListener('click', closeEditModal);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Initialize
loadAdminSongs();