// 营销洞察 - 核心逻辑

class MarketingInsights {
    constructor() {
        this.currentPage = 'home';
        this.allItems = [];
        this.searchQuery = '';
        this.isLoading = false;
        this.sourceRegionFilter = 'all';

        this.loadConfig();
        this.initElements();
        this.bindEvents();
        this.loadData();
        this.updateDate();
    }

    initElements() {
        this.el = {
            navLinks: document.querySelectorAll('.nav-link'),
            menuBtn: document.getElementById('menuBtn'),
            navMenu: document.getElementById('navMenu'),
            searchBtn: document.getElementById('searchBtn'),
            refreshBtn: document.getElementById('refreshBtn'),
            settingsBtn: document.getElementById('settingsBtn'),

            pages: document.querySelectorAll('.page'),

            searchPanel: document.getElementById('searchPanel'),
            searchInput: document.getElementById('searchInput'),
            searchClose: document.getElementById('searchClose'),

            homeDate: document.getElementById('homeDate'),
            headlineMain: document.getElementById('headlineMain'),
            headlineSide: document.getElementById('headlineSide'),
            categoryGrid: document.getElementById('categoryGrid'),
            lastUpdate: document.getElementById('lastUpdate'),
            recentList: document.getElementById('recentList'),

            gridEvents: document.getElementById('grid-events'),
            gridCreative: document.getElementById('grid-creative'),
            gridOperation: document.getElementById('grid-operation'),
            gridTrends: document.getElementById('grid-trends'),
            gridAiTools: document.getElementById('grid-ai-tools'),
            gridAigc: document.getElementById('grid-aigc'),
            gridReports: document.getElementById('grid-reports'),

            settingsPanel: document.getElementById('settingsPanel'),
            settingsClose: document.getElementById('settingsClose'),
            sourceFilterBtns: document.querySelectorAll('.filter-btn'),
            sourceList: document.getElementById('sourceList'),
            newSourceName: document.getElementById('newSourceName'),
            newSourceUrl: document.getElementById('newSourceUrl'),
            newSourceCategory: document.getElementById('newSourceCategory'),
            addSourceBtn: document.getElementById('addSourceBtn'),
            exportBtn: document.getElementById('exportBtn'),
            importBtn: document.getElementById('importBtn'),
            importFile: document.getElementById('importFile'),
            clearBtn: document.getElementById('clearBtn'),

            loadingOverlay: document.getElementById('loadingOverlay'),
            toastContainer: document.getElementById('toastContainer')
        };
    }

    bindEvents() {
        // 导航切换
        this.el.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchPage(link.dataset.page);
            });
        });

        // Logo
        document.querySelector('.nav-logo').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchPage('home');
        });

        // 移动端菜单
        this.el.menuBtn.addEventListener('click', () => {
            this.el.navMenu.classList.toggle('show');
        });

        // 搜索
        this.el.searchBtn.addEventListener('click', () => this.toggleSearch(true));
        this.el.searchClose.addEventListener('click', () => this.toggleSearch(false));
        this.el.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.handleSearch();
        });

        // 刷新
        this.el.refreshBtn.addEventListener('click', () => this.refreshData());

        // 设置
        this.el.settingsBtn.addEventListener('click', () => this.toggleSettings(true));
        this.el.settingsClose.addEventListener('click', () => this.toggleSettings(false));
        this.el.settingsPanel.addEventListener('click', (e) => {
            if (e.target === this.el.settingsPanel) {
                this.toggleSettings(false);
            }
        });

        // 源筛选
        this.el.sourceFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.el.sourceFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.sourceRegionFilter = btn.dataset.region;
                this.renderSourceList();
            });
        });

        // 添加源
        this.el.addSourceBtn.addEventListener('click', () => this.addSource());

        // 数据管理
        this.el.exportBtn.addEventListener('click', () => this.exportConfig());
        this.el.importBtn.addEventListener('click', () => this.el.importFile.click());
        this.el.importFile.addEventListener('change', (e) => this.importConfig(e));
        this.el.clearBtn.addEventListener('click', () => this.clearData());

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.toggleSearch(false);
                this.toggleSettings(false);
            }
        });
    }

    loadConfig() {
        const saved = localStorage.getItem('marketingInsights_config');
        if (saved) {
            const config = JSON.parse(saved);
            this.sources = config.sources || RSS_CONFIG.defaultSources;
        } else {
            this.sources = [...RSS_CONFIG.defaultSources];
        }
    }

    saveConfig() {
        localStorage.setItem('marketingInsights_config', JSON.stringify({
            sources: this.sources
        }));
    }

    async loadData() {
        const cached = localStorage.getItem('marketingInsights_cache');
        if (cached) {
            const cache = JSON.parse(cached);
            const age = Date.now() - cache.timestamp;

            if (age < RSS_CONFIG.api.cacheTime) {
                this.allItems = cache.items;
                this.render();
                return;
            }
        }

        await this.refreshData();
    }

    async refreshData() {
        if (this.isLoading) return;

        this.isLoading = true;
        this.showLoading(true);

        const enabledSources = this.sources.filter(s => s.enabled);
        const promises = enabledSources.map(source => this.fetchRSS(source));

        try {
            await Promise.allSettled(promises);
            this.cacheData();
            this.render();
            this.showToast('内容已更新', 'success');
        } catch (error) {
            this.showToast('部分内容获取失败', 'error');
        } finally {
            this.isLoading = false;
            this.showLoading(false);
        }
    }

    async fetchRSS(source) {
        const url = `${RSS_CONFIG.api.baseUrl}?rss_url=${encodeURIComponent(source.url)}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.status === 'ok' && data.items) {
                const items = data.items.slice(0, 10).map(item => ({
                    id: this.genId(),
                    title: item.title,
                    link: item.link,
                    pubDate: new Date(item.pubDate).getTime(),
                    category: source.category,
                    priority: source.priority,
                    source: source.name,
                    region: source.region || '国际',
                    description: this.cleanHtml(item.description || item.content || ''),
                    thumbnail: item.thumbnail || item.enclosure?.link || null
                }));

                this.allItems.push(...items);
            }
        } catch (error) {
            console.error(`Failed to fetch ${source.name}:`, error);
        }
    }

    genId() {
        return Math.random().toString(36).substring(2, 11);
    }

    // 根据内容生成唯一图片URL
    getUniqueImage(item) {
        // 如果有缩略图，直接使用
        if (item.thumbnail && item.thumbnail.startsWith('http')) {
            return item.thumbnail;
        }

        // 根据分类和时间生成唯一图片
        const categoryImages = {
            '活动营销': [1015, 1025, 1030, 1032, 1040, 1050, 1060, 1070, 1080, 1090],
            '创意案例': [1115, 1125, 1130, 1132, 1140, 1150, 1160, 1170, 1180, 1190],
            '运营数据': [1215, 1225, 1230, 1232, 1240, 1250, 1260, 1270, 1280, 1290],
            '行业动态': [2015, 2025, 2030, 2032, 2040, 2050, 2060, 2070, 2080, 2090],
            'AI工具': [3015, 3025, 3030, 3032, 3040, 3050, 3060, 3070, 3080, 3090],
            'AIGC热点': [4015, 4025, 4030, 4032, 4040, 4050, 4060, 4070, 4080, 4090],
            '行业报告': [5015, 5025, 5030, 5032, 5040, 5050, 5060, 5070, 5080, 5090]
        };

        const seeds = categoryImages[item.category] || categoryImages['行业动态'];
        const seed = seeds[Math.abs(this.hashCode(item.title + item.source)) % seeds.length];

        // 使用Unsplash Source API生成唯一图片
        return `https://source.unsplash.com/featured/800x450/?business,marketing,technology&sig=${seed}`;
    }

    // 生成字符串hash
    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    cleanHtml(html) {
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent || div.innerText || '';
    }

    cacheData() {
        localStorage.setItem('marketingInsights_cache', JSON.stringify({
            items: this.allItems,
            timestamp: Date.now()
        }));
    }

    render() {
        this.renderHeadlines();
        this.renderCategories();
        this.renderRecentList();
        this.renderCategoryPages();
        this.updateLastUpdate();
    }

    renderHeadlines() {
        const headlines = this.allItems
            .filter(item => item.priority === '高')
            .sort((a, b) => b.pubDate - a.pubDate)
            .slice(0, 3);

        if (headlines.length === 0) {
            headlines.push(...this.allItems.slice(0, 3));
        }

        // 主头条
        if (headlines[0]) {
            const main = headlines[0];
            const bgImage = this.getUniqueImage(main);
            this.el.headlineMain.innerHTML = `
                <div class="headline-card main-card"
                     style="background-image: url('${bgImage}')"
                     onclick="window.open('${main.link}', '_blank')">
                    <div class="headline-content">
                        <span class="headline-tag">${main.category}</span>
                        <h2 class="headline-title">${this.escapeHtml(main.title)}</h2>
                        <p class="headline-meta">${main.source} · ${this.timeAgo(main.pubDate)}</p>
                    </div>
                </div>
            `;
        }

        // 侧边头条
        if (headlines.length > 1) {
            this.el.headlineSide.innerHTML = headlines.slice(1).map(item => {
                const bgImage = this.getUniqueImage(item);
                return `
                    <div class="headline-card side-card"
                         style="background-image: url('${bgImage}')"
                         onclick="window.open('${item.link}', '_blank')">
                        <div class="headline-content">
                            <span class="headline-tag">${item.category}</span>
                            <h3 class="headline-title">${this.escapeHtml(item.title)}</h3>
                            <p class="headline-meta">${item.source}</p>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    renderCategories() {
        const categories = RSS_CONFIG.categories.slice(1);

        this.el.categoryGrid.innerHTML = categories.map(cat => {
            const count = this.allItems.filter(item => item.category === cat.name).length;
            const iconId = cat.icon.replace('icon-', '');
            return `
                <div class="category-card" onclick="app.switchPage('${this.getCategoryPage(cat.name)}')">
                    <div class="category-icon">
                        <svg><use href="#icon-${iconId}"/></svg>
                    </div>
                    <h3 class="category-name">${cat.name}</h3>
                    <p class="category-count">${count} 条内容</p>
                </div>
            `;
        }).join('');
    }

    getCategoryPage(category) {
        const map = {
            '活动营销': 'events',
            '创意案例': 'creative',
            '运营数据': 'operation',
            '行业动态': 'trends',
            'AI工具': 'ai-tools',
            'AIGC热点': 'aigc',
            '行业报告': 'reports'
        };
        return map[category] || 'home';
    }

    renderRecentList() {
        const recent = this.allItems
            .sort((a, b) => b.pubDate - a.pubDate)
            .slice(0, 6);

        this.el.recentList.innerHTML = recent.map(item => this.renderCard(item)).join('');
    }

    renderCard(item) {
        const bgImage = this.getUniqueImage(item);
        return `
            <div class="content-card" onclick="window.open('${item.link}', '_blank')">
                <div class="card-image" style="background-image: url('${bgImage}')"></div>
                <div class="card-body">
                    <div class="card-category">
                        ${item.category}
                        <span class="card-region">${item.region}</span>
                    </div>
                    <h3 class="card-title">${this.escapeHtml(item.title)}</h3>
                    <p class="card-desc">${this.escapeHtml(item.description.substring(0, 120))}</p>
                    <div class="card-footer">
                        <span class="card-source">${item.source}</span>
                        <span class="card-time">${this.timeAgo(item.pubDate)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderCategoryPages() {
        const categoryMap = {
            'grid-events': '活动营销',
            'grid-creative': '创意案例',
            'grid-operation': '运营数据',
            'grid-trends': '行业动态',
            'grid-ai-tools': 'AI工具',
            'grid-aigc': 'AIGC热点',
            'grid-reports': '行业报告'
        };

        for (const [gridId, category] of Object.entries(categoryMap)) {
            const grid = document.getElementById(gridId);
            if (!grid) continue;

            const items = this.allItems
                .filter(item => item.category === category)
                .sort((a, b) => {
                    const pWeight = RSS_CONFIG.priorityWeight;
                    if (pWeight[a.priority] !== pWeight[b.priority]) {
                        return pWeight[b.priority] - pWeight[a.priority];
                    }
                    return b.pubDate - a.pubDate;
                });

            if (items.length === 0) {
                grid.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2"/>
                                <line x1="3" y1="9" x2="21" y2="9"/>
                                <line x1="9" y1="3" x2="9" y2="9"/>
                            </svg>
                        </div>
                        <h3 class="empty-title">暂无内容</h3>
                        <p class="empty-desc">点击刷新按钮获取最新内容</p>
                    </div>
                `;
            } else {
                grid.innerHTML = items.map(item => this.renderCard(item)).join('');
            }
        }
    }

    switchPage(page) {
        this.currentPage = page;

        this.el.navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        this.el.pages.forEach(p => {
            const pageName = p.id.replace('page-', '');
            p.classList.toggle('active', pageName === page);
        });

        // 关闭移动端菜单
        this.el.navMenu.classList.remove('show');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    toggleSearch(show) {
        this.el.searchPanel.classList.toggle('show', show);
        if (show) {
            setTimeout(() => this.el.searchInput.focus(), 300);
        } else {
            this.el.searchInput.value = '';
            this.searchQuery = '';
            this.renderRecentList();
            document.querySelector('.recent-section .section-title').textContent = '最近更新';
        }
    }

    handleSearch() {
        if (!this.searchQuery.trim()) {
            this.renderRecentList();
            document.querySelector('.recent-section .section-title').textContent = '最近更新';
            return;
        }

        const query = this.searchQuery.toLowerCase();
        const results = this.allItems.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.source.toLowerCase().includes(query)
        );

        this.el.recentList.innerHTML = results.slice(0, 10).map(item => this.renderCard(item)).join('');
        document.querySelector('.recent-section .section-title').textContent = `搜索结果 (${results.length})`;
    }

    toggleSettings(show) {
        this.el.settingsPanel.classList.toggle('show', show);
        if (show) {
            this.renderSourceList();
        }
    }

    renderSourceList() {
        let filteredSources = this.sources;
        if (this.sourceRegionFilter !== 'all') {
            filteredSources = this.sources.filter(s => s.region === this.sourceRegionFilter);
        }

        this.el.sourceList.innerHTML = filteredSources.map((source, index) => {
            const realIndex = this.sources.indexOf(source);
            return `
                <div class="source-item">
                    <div class="source-info">
                        <h4>${this.escapeHtml(source.name)}</h4>
                        <p>${source.category} · ${source.region || '国际'}</p>
                    </div>
                    <div class="source-toggle">
                        <label class="switch">
                            <input type="checkbox" ${source.enabled ? 'checked' : ''} data-index="${realIndex}">
                            <span class="switch-slider"></span>
                        </label>
                        <button class="delete-btn" data-index="${realIndex}">删除</button>
                    </div>
                </div>
            `;
        }).join('');

        // 绑定事件
        this.el.sourceList.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const idx = parseInt(e.target.dataset.index);
                this.sources[idx].enabled = e.target.checked;
                this.saveConfig();
            });
        });

        this.el.sourceList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.index);
                if (confirm('确定要删除这个信息源吗？')) {
                    this.sources.splice(idx, 1);
                    this.saveConfig();
                    this.renderSourceList();
                    this.showToast('已删除', 'success');
                }
            });
        });
    }

    addSource() {
        const name = this.el.newSourceName.value.trim();
        const url = this.el.newSourceUrl.value.trim();
        const category = this.el.newSourceCategory.value;

        if (!name || !url) {
            this.showToast('请填写完整信息', 'error');
            return;
        }

        this.sources.push({
            id: this.genId(),
            name,
            url,
            category,
            priority: '中',
            enabled: true,
            region: '中国'
        });

        this.saveConfig();
        this.renderSourceList();

        this.el.newSourceName.value = '';
        this.el.newSourceUrl.value = '';

        this.showToast('已添加新信息源', 'success');
    }

    exportConfig() {
        const data = {
            sources: this.sources,
            exportTime: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `marketing-insights-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.showToast('配置已导出', 'success');
    }

    importConfig(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                if (data.sources) {
                    this.sources = data.sources;
                    this.saveConfig();
                    this.renderSourceList();
                    this.showToast('配置已导入', 'success');
                }
            } catch (err) {
                this.showToast('导入失败：文件格式错误', 'error');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    clearData() {
        if (confirm('确定要清除所有数据吗？')) {
            localStorage.removeItem('marketingInsights_config');
            localStorage.removeItem('marketingInsights_cache');
            this.sources = [...RSS_CONFIG.defaultSources];
            this.allItems = [];
            this.render();
            this.renderSourceList();
            this.showToast('数据已清除', 'success');
        }
    }

    showLoading(show) {
        this.el.loadingOverlay.classList.toggle('show', show);
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        this.el.toastContainer.appendChild(toast);

        setTimeout(() => toast.remove(), 3000);
    }

    updateDate() {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        this.el.homeDate.textContent = now.toLocaleDateString('zh-CN', options);
    }

    updateLastUpdate() {
        const cache = localStorage.getItem('marketingInsights_cache');
        if (cache) {
            const { timestamp } = JSON.parse(cache);
            this.el.lastUpdate.textContent = `最后更新: ${this.timeAgo(timestamp)}`;
        }
    }

    timeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        if (days < 7) return `${days}天前`;

        const date = new Date(timestamp);
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 初始化
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new MarketingInsights();
});
