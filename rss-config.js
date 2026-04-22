// RSS源配置文件 - 针对ToB科技营销经理优化

const RSS_CONFIG = {
    // 默认RSS源列表
    defaultSources: [
        // ===== 高优先级：活动营销 =====
        {
            id: 'eventbrite-blog',
            name: 'Eventbrite',
            url: 'https://www.eventbrite.com/blog/rss/',
            category: '活动营销',
            priority: '高',
            enabled: true,
            region: '国际'
        },
        {
            id: 'marketo-events',
            name: 'Marketo',
            url: 'https://blog.marketo.com/category/events/feed',
            category: '活动营销',
            priority: '高',
            enabled: true,
            region: '国际'
        },
        {
            id: 'hubspot-events',
            name: 'HubSpot',
            url: 'https://blog.hubspot.com/marketing/topic/events/rss.xml',
            category: '活动营销',
            priority: '高',
            enabled: true,
            region: '国际'
        },
        {
            id: 'eventex',
            name: 'Eventex Awards',
            url: 'https://eventex.co/feed/',
            category: '活动营销',
            priority: '高',
            enabled: true,
            region: '国际'
        },

        // ===== 创意案例 - 中国 =====
        {
            id: 'digitaling',
            name: '数英网',
            url: 'https://www.digitaling.com/rss',
            category: '创意案例',
            priority: '高',
            enabled: true,
            region: '中国'
        },
        {
            id: 'meihua',
            name: '梅花网',
            url: 'https://www.meihua.info/rss',
            category: '创意案例',
            priority: '高',
            enabled: true,
            region: '中国'
        },
        {
            id: 'adquan',
            name: '广告门',
            url: 'https://www.adquan.com/rss',
            category: '创意案例',
            priority: '高',
            enabled: true,
            region: '中国'
        },
        {
            id: 'socialbeta',
            name: 'SocialBeta',
            url: 'https://socialbeta.com/rss',
            category: '创意案例',
            priority: '高',
            enabled: true,
            region: '中国'
        },

        // ===== 运营数据 - 中国 =====
        {
            id: 'newrank',
            name: '新榜',
            url: 'https://www.newrank.cn/rss',
            category: '运营数据',
            priority: '中',
            enabled: true,
            region: '中国'
        },
        {
            id: 'chanmama',
            name: '蝉妈妈',
            url: 'https://www.chanmama.com/rss',
            category: '运营数据',
            priority: '中',
            enabled: true,
            region: '中国'
        },
        {
            id: 'oceanengine',
            name: '巨量算数',
            url: 'https://trendinsight.oceanengine.cn/rss',
            category: '运营数据',
            priority: '中',
            enabled: true,
            region: '中国'
        },

        // ===== 行业动态 - 中国 =====
        {
            id: '36kr',
            name: '36氪',
            url: 'https://36kr.com/feed',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '中国'
        },
        {
            id: 'huxiu',
            name: '虎嗅',
            url: 'https://www.huxiu.com/rss/0.xml',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '中国'
        },
        {
            id: 'topys',
            name: 'TOPYS',
            url: 'https://www.topys.cn/rss',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '中国'
        },

        // ===== 行业动态 - 国际 =====
        {
            id: 'socialmedia-today',
            name: 'Social Media Today',
            url: 'https://www.socialmediatoday.com/rss.xml',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'marketing-land',
            name: 'Marketing Land',
            url: 'https://marketingland.com/feed',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'adweek',
            name: 'AdWeek',
            url: 'https://www.adweek.com/feed/',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'marketing-week',
            name: 'Marketing Week',
            url: 'https://www.marketingweek.com/feed/',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'content-marketing',
            name: 'Content Marketing Institute',
            url: 'https://contentmarketinginstitute.com/feed/',
            category: '行业动态',
            priority: '中',
            enabled: true,
            region: '国际'
        },

        // ===== AI营销工具 =====
        {
            id: 'producthunt-ai',
            name: 'Product Hunt',
            url: 'https://www.producthunt.com/feed',
            category: 'AI工具',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'ai-weekly',
            name: 'AI Weekly',
            url: 'https://aiweekly.co/rss',
            category: 'AI工具',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'futurepedia',
            name: 'Futurepedia',
            url: 'https://www.futurepedia.io/rss',
            category: 'AI工具',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'marketing-ai',
            name: 'Marketing AI Institute',
            url: 'https://www.marketingaiinstitute.com/blog/rss.xml',
            category: 'AI工具',
            priority: '中',
            enabled: true,
            region: '国际'
        },

        // ===== AIGC热点 =====
        {
            id: 'openai-blog',
            name: 'OpenAI',
            url: 'https://openai.com/blog/rss.xml',
            category: 'AIGC热点',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'stability-ai',
            name: 'Stability AI',
            url: 'https://stability.ai/blog/feed.xml',
            category: 'AIGC热点',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'midjourney',
            name: 'Midjourney',
            url: 'https://www.midjourney.com/blog/feed.xml',
            category: 'AIGC热点',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'huggingface',
            name: 'Hugging Face',
            url: 'https://huggingface.co/blog/feed.xml',
            category: 'AIGC热点',
            priority: '中',
            enabled: true,
            region: '国际'
        },

        // ===== 行业报告 =====
        {
            id: 'emarketer',
            name: 'eMarketer',
            url: 'https://www.emarketer.com/feed',
            category: '行业报告',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'gartner-marketing',
            name: 'Gartner',
            url: 'https://www.gartner.com/en/marketing/feed',
            category: '行业报告',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'mckinsey',
            name: 'McKinsey',
            url: 'https://www.mckinsey.com/feeds/insights.xml',
            category: '行业报告',
            priority: '中',
            enabled: true,
            region: '国际'
        },
        {
            id: 'hbr',
            name: 'Harvard Business Review',
            url: 'https://hbr.org/feed',
            category: '行业报告',
            priority: '中',
            enabled: true,
            region: '国际'
        }
    ],

    // 分类列表
    categories: [
        { id: 'headlines', name: '重磅头条', icon: 'icon-headlines' },
        { id: 'events', name: '活动营销', icon: 'icon-events' },
        { id: 'creative', name: '创意案例', icon: 'icon-creative' },
        { id: 'operation', name: '运营数据', icon: 'icon-operation' },
        { id: 'trends', name: '行业动态', icon: 'icon-trends' },
        { id: 'ai-tools', name: 'AI工具', icon: 'icon-ai' },
        { id: 'aigc', name: 'AIGC热点', icon: 'icon-aigc' },
        { id: 'reports', name: '行业报告', icon: 'icon-reports' }
    ],

    // RSS2JSON API配置
    api: {
        baseUrl: 'https://api.rss2json.com/v1/api.json',
        apiKey: '',
        cacheTime: 30 * 60 * 1000
    },

    // 优先级权重
    priorityWeight: {
        '高': 3,
        '中': 2,
        '低': 1
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = RSS_CONFIG;
}
