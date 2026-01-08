let posts = [];   

async function getPosts() {
    try {
        const response = await fetch('https://dummyjson.com/posts?limit=372'); 
        const data = await response.json();
        
        posts = data.posts; 
        
        renderPosts(posts); 
        renderTags(posts);  
        
    } catch (error) {
        console.error("Error fetching data:", error);
        const container = document.getElementById('postsContainer');
        if(container) container.innerHTML = "<div class='loader'>Failed to load data.</div>";
    }
}

function renderPosts(postsToRender) {
    const container = document.getElementById('postsContainer');
    if (!container) return;

    if (postsToRender.length === 0) {
        container.innerHTML = '<div class="loader">No posts found...</div>';
        return;
    }

    container.innerHTML = postsToRender.map(post => `
        <article class="post-card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
            <div class="post-tags-list">
                ${post.tags.map(t => `<span class="post-tag">#${t}</span>`).join('')}
            </div>
            <div class="post-stats">
                <span><i class="fa-solid fa-eye"></i> ${post.views}</span>
                <span><i class="fa-solid fa-heart"></i> ${post.reactions.likes || 0}</span>
                <span><i class="fa-solid fa-thumbs-down"></i> ${post.reactions.dislikes || 0}</span>
            </div>
        </article>
    `).join('');
}

function renderTags(allPosts) {
    const cloud = document.getElementById('tagsCloud');
    if (!cloud) return;
    
    const uniqueTags = [...new Set(allPosts.flatMap(p => p.tags))];
    
    cloud.innerHTML = uniqueTags.map(tag => `
        <span class="tag-item" onclick="filterByTag('${tag}')">#${tag}</span>
    `).join('');
}

function filterByTag(tagName) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = tagName;
    
    const filtered = posts.filter(p => p.tags.includes(tagName));
    renderPosts(filtered);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function searchPosts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const term = searchInput.value.toLowerCase();
    const filtered = posts.filter(p => 
        p.title.toLowerCase().includes(term) || 
        p.body.toLowerCase().includes(term) ||
        p.tags.some(t => t.toLowerCase().includes(term)) 
    );
    renderPosts(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    getPosts();
});