const SUPABASE_URL = "https://byrbuhajngwnqhycnhus.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5cmJ1aGFqbmd3bnFoeWNuaHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3MjE1NzYsImV4cCI6MjEwMDI5NzU3Nn0.2VbEjkvth0KxGMGtLQzq-pqDa21JojukbrPJdqfCxfw";

async function fetchTasks() {
    const list = document.getElementById('task-list');
    
    try {
        // Yahan humne sirf select=* rakha hai (Filter hata diya)
        const response = await fetch(`${SUPABASE_URL}/rest/v1/Task?select=*`, {
            headers: { 
                'apikey': SUPABASE_KEY, 
                'Authorization': `Bearer ${SUPABASE_KEY}` 
            }
        });

        const tasks = await response.json();
        
        if (tasks.length === 0) {
            list.innerHTML = "<li>No tasks in database.</li>";
            return;
        }

        // Saare tasks show ho jayenge
        list.innerHTML = tasks.map(t => `
            <li>
                <strong>${t.title}</strong>
                <span style="display:block; color:#666;">${t.description || ''}</span>
            </li>
        `).join('');

    } catch (error) { 
        console.error(error);
        list.innerHTML = "<li>Error loading data.</li>"; 
    }
}

// Bas fetchTasks call karein, koi ID nahi chahiye
fetchTasks();