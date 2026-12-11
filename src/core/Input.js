export class Input
{
    constructor()
    {
        this.keys = new Set();

        window.addEventListener('keydown', (event) => 
        {
            if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft','ArrowRight'].includes(event.code))
            {
            event.preventDefault();
            }
            this.keys.add(event.code); 
        });
        window.addEventListener('keyup', (event) => { this.keys.delete(event.code); });
        window.addEventListener('blur', () => { this.keys.clear(); });      
    }

    isKeyDown(key) 
    { 
        return this.keys.has(key); 
    }
}