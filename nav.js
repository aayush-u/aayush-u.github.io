class SiteNav extends HTMLElement {
    connectedCallback() {
        const inSubfolder = location.pathname.includes("/projects/");
        const prefix = inSubfolder ? "../" : "";

        this.innerHTML = `
            <nav>
                <a href="${prefix}index.html">Home</a> | 
                <a href="${prefix}about-me.html">More on me</a> | 
                <a href="${prefix}projects.html">Thinking Sand</a>
                <button id="theme-toggle">Dark mode</button>
            </nav>
            <hr>
        `;
    }
}

customElements.define("site-nav", SiteNav);
