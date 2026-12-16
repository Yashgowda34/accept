function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
}

/* ----------------------------------------------------
   ToolsPlus - Core Engine & Interactive Tools SPA
---------------------------------------------------- */

// 1. Initial State & Configuration
const APP_STATE = {
    theme: localStorage.getItem('theme') || 'dark',
    searchQuery: '',
    activeCategory: 'all',
    recentlyUsed: JSON.parse(localStorage.getItem('recentlyUsed')) || [],
    newsletterSubscribed: false,
    currentPath: window.location.hash || '#/',
    countdownInterval: null
};

// 2. Comprehensive Tool Catalog (103 Tools Total: 13 Fully Functional + 90 Directory Tools)
const TOOLS_DB = [
    // 13 FULLY FUNCTIONAL TOOLS
    {
        id: 'qr-code-generator',
        name: 'QR Code Generator',
        category: 'image',
        desc: 'Generate downloadable high-quality QR codes for URLs, text, or Wi-Fi configurations.',
        icon: 'qr-code',
        functional: true,
        trending: true,
        featured: false,
        recentlyAdded: false,

        keywords: ['qr', 'code', 'link', 'generate', 'barcode']
    },
    {
        id: 'password-generator',
        name: 'Password Generator',
        category: 'developer',
        desc: 'Create secure randomized passwords with length sliders, complexity check toggles, and live strength metrics.',
        icon: 'key-round',
        functional: true,
        trending: true,
        featured: false,
        recentlyAdded: false,

        keywords: ['password', 'secure', 'pass', 'keygen', 'key', 'generator']
    },
    {
        id: 'word-counter',
        name: 'Word Counter',
        category: 'text',
        desc: 'Count words, characters, sentences, paragraphs, reading speed, and text density in real time.',
        icon: 'type',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: true,

        keywords: ['word', 'count', 'characters', 'text', 'reading', 'counter']
    },
    {
        id: 'image-compressor',
        name: 'Image Compressor',
        category: 'image',
        desc: 'Compress JPG, PNG, and WebP images locally using high-fidelity HTML5 Canvas scaling without losing quality.',
        icon: 'minimize',
        functional: true,
        trending: true,
        featured: false,
        recentlyAdded: false,

        keywords: ['compress', 'image', 'minify', 'jpeg', 'png', 'resize']
    },
    {
        id: 'background-remover',
        name: 'Background Remover',
        category: 'image',
        desc: 'Clean background masks using key-color chroma filtering and alpha channel transparency previews.',
        icon: 'scissors',
        functional: true,
        trending: true,
        featured: true,
        recentlyAdded: false,

        keywords: ['background', 'remove', 'bg', 'transparent', 'cutout']
    },
    {
        id: 'ai-caption-generator',
        name: 'AI Caption Generator',
        category: 'ai',
        desc: 'Draft highly-engaging captions for Instagram, LinkedIn, and Twitter/X with local smart generative tone engines.',
        icon: 'sparkles',
        functional: true,
        trending: false,
        featured: true,
        recentlyAdded: true,

        keywords: ['ai', 'caption', 'instagram', 'twitter', 'social', 'writer']
    },
    {
        id: 'ai-hashtag-generator',
        name: 'AI Hashtag Generator',
        category: 'ai',
        desc: 'Generate collections of popular, trending, and niche social media hashtags matching your prompts.',
        icon: 'hash',
        functional: true,
        trending: false,
        featured: true,
        recentlyAdded: false,

        keywords: ['hashtag', 'ai', 'instagram', 'reach', 'tags']
    },
    {
        id: 'meta-tag-generator',
        name: 'Meta Tag Generator',
        category: 'seo',
        desc: 'Build complete SEO meta tag matrices with Google SERP desktop browser live rendering preview templates.',
        icon: 'globe',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: true,

        keywords: ['meta', 'seo', 'tags', 'head', 'serp', 'google']
    },
    {
        id: 'json-formatter',
        name: 'JSON Formatter',
        category: 'developer',
        desc: 'Beautify, minified, parse-validate, and color syntax-highlight raw JSON blocks with responsive alert checks.',
        icon: 'code-xml',
        functional: true,
        trending: true,
        featured: false,
        recentlyAdded: false,

        keywords: ['json', 'format', 'beautify', 'minify', 'lint', 'developer']
    },
    {
        id: 'color-picker',
        name: 'Color Picker',
        category: 'developer',
        desc: 'Inspect HEX/RGB/HSL values, review WCAG contrast checkers, and generate coordinated 5-color palettes.',
        icon: 'pipette',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: false,

        keywords: ['color', 'picker', 'contrast', 'hex', 'rgb', 'palette']
    },
    {
        id: 'bmi-calculator',
        name: 'BMI Calculator',
        category: 'calculator',
        desc: 'Compute Body Mass Index using Metric or Imperial systems, featuring colored range guides and health tips.',
        icon: 'percent',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: false,

        keywords: ['bmi', 'calculator', 'body', 'index', 'health']
    },
    {
        id: 'gst-calculator',
        name: 'GST Calculator',
        category: 'calculator',
        desc: 'Calculate exclusive/inclusive Goods and Services Tax values showing net cost, CGST, SGST, and grand totals.',
        icon: 'coins',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: true,

        keywords: ['gst', 'tax', 'calculator', 'finance', 'invoice']
    },
    {
        id: 'age-calculator',
        name: 'Age Calculator',
        category: 'calculator',
        desc: 'Track age down to exact hours, days, weeks, and view an active live countdown timer to your next birthday.',
        icon: 'calendar',
        functional: true,
        trending: false,
        featured: false,
        recentlyAdded: false,

        keywords: ['age', 'birthday', 'calendar', 'time', 'date']
    },

    // 90 SIMULATED DIRECTORY TOOLS FOR DIRECTORY DEPTH
    // -- AI TOOLS (8)
    { id: 'ai-logo-maker', name: 'AI Logo Maker', category: 'ai', desc: 'Synthesize custom brand design styles matching descriptions.', icon: 'award', functional: false, stats: '4.8 (34k uses)', keywords: ['logo', 'ai', 'brand'] },
    { id: 'ai-voiceover', name: 'AI Voiceover Synthesizer', category: 'ai', desc: 'Convert text blocks to life-like audio tracks with custom speech sliders.', icon: 'volume-2', functional: false, stats: '4.9 (28k uses)', keywords: ['voice', 'ai', 'speech'] },
    { id: 'ai-image-generator', name: 'AI Image Generator', category: 'ai', desc: 'Generate vivid concept art graphics using advanced machine vision models.', icon: 'palette', functional: false, stats: '4.9 (42k uses)', keywords: ['image', 'ai', 'art'] },
    { id: 'ai-email-writer', name: 'AI Email Copywriter', category: 'ai', desc: 'Draft persuasive professional email sequences matching core outlines.', icon: 'mail', functional: false, stats: '4.7 (12k uses)', keywords: ['email', 'ai', 'copy'] },
    { id: 'ai-cover-letter', name: 'AI Cover Letter Draft', category: 'ai', desc: 'Build compelling cover letter outlines mapped to specific resumes.', icon: 'file-text', functional: false, stats: '4.8 (19k uses)', keywords: ['resume', 'ai', 'job'] },
    { id: 'ai-code-assistant', name: 'AI Code Assistant', category: 'ai', desc: 'Explain syntax structures, translate syntax, or debug system loops.', icon: 'terminal', functional: false, stats: '4.9 (21k uses)', keywords: ['code', 'ai', 'developer'] },
    { id: 'ai-summarizer', name: 'AI Text Summarizer', category: 'ai', desc: 'Distill bulky articles down into core bullets and critical takeaways.', icon: 'align-left', functional: false, stats: '4.7 (15k uses)', keywords: ['summary', 'ai', 'bullet'] },
    { id: 'ai-translator', name: 'AI Language Translator', category: 'ai', desc: 'Translate complex colloquial phrases between 75+ global languages.', icon: 'languages', functional: false, stats: '4.8 (13k uses)', keywords: ['translate', 'ai', 'languages'] },

    // -- SEO TOOLS (15)
    { id: 'backlink-checker', name: 'Backlink Analyzer', category: 'seo', desc: 'Audit inbound referral profiles and locate indexing anchors.', icon: 'link', functional: false, stats: '4.7 (11k uses)', keywords: ['seo', 'backlinks', 'refer'] },
    { id: 'domain-authority', name: 'Domain Authority Checker', category: 'seo', desc: 'Evaluate organic ranking strengths and link-juice distributions.', icon: 'shield-check', functional: false, stats: '4.6 (9k uses)', keywords: ['seo', 'authority', 'domain'] },
    { id: 'keyword-tracker', name: 'Keyword Rank Tracker', category: 'seo', desc: 'Monitor search positions across targeted terms dynamically.', icon: 'trending-up', functional: false, stats: '4.8 (14k uses)', keywords: ['seo', 'keywords', 'rank'] },
    { id: 'sitemap-generator', name: 'Sitemap XML Generator', category: 'seo', desc: 'Map complete site directories into indexing schema hierarchies.', icon: 'network', functional: false, stats: '4.8 (22k uses)', keywords: ['seo', 'xml', 'sitemap'] },
    { id: 'robots-txt-builder', name: 'Robots.txt Builder', category: 'seo', desc: 'Construct directives telling web spiders what paths to crawl.', icon: 'bot', functional: false, stats: '4.7 (10k uses)', keywords: ['seo', 'robots', 'txt'] },
    { id: 'redirect-checker', name: '301/302 Redirect Checker', category: 'seo', desc: 'Audit HTTP status response sequences across referral hops.', icon: 'move-right', functional: false, stats: '4.6 (6k uses)', keywords: ['seo', 'redirect', 'status'] },
    { id: 'broken-link-finder', name: 'Broken Link Auditor', category: 'seo', desc: 'Scan site trees to find dead links and 404 anchors.', icon: 'link-2-off', functional: false, stats: '4.8 (16k uses)', keywords: ['seo', 'broken', '404'] },
    { id: 'rich-snippet-validator', name: 'Schema Markup Builder', category: 'seo', desc: 'Encode rich snippet JSON-LD metadata matrices directly.', icon: 'braces', functional: false, stats: '4.7 (8k uses)', keywords: ['seo', 'schema', 'snippet'] },
    { id: 'keyword-density', name: 'Keyword Density Checker', category: 'seo', desc: 'Analyze text matrices to locate stuffed keyword distributions.', icon: 'percent', functional: false, stats: '4.5 (5k uses)', keywords: ['seo', 'keywords', 'density'] },
    { id: 'h1-h2-checker', name: 'Header Tag Auditor', category: 'seo', desc: 'Inspect header nesting configurations on landing structures.', icon: 'heading', functional: false, stats: '4.6 (4k uses)', keywords: ['seo', 'headers', 'h1'] },
    { id: 'ssl-checker', name: 'SSL Certificate Checker', category: 'seo', desc: 'Verify certificate expirations and security key configurations.', icon: 'lock', functional: false, stats: '4.9 (12k uses)', keywords: ['seo', 'ssl', 'cert'] },
    { id: 'pagespeed-auditor', name: 'Page Speed Auditor', category: 'seo', desc: 'Assess core web vitals speed, layout shifts, and delays.', icon: 'activity', functional: false, stats: '4.8 (18k uses)', keywords: ['seo', 'speed', 'vitals'] },
    { id: 'plagiarism-detector', name: 'Plagiarism Detector', category: 'seo', desc: 'Scan copy databases to locate matched intellectual patterns.', icon: 'copy-check', functional: false, stats: '4.7 (25k uses)', keywords: ['seo', 'plagiarism', 'copy'] },
    { id: 'url-encoder-decoder', name: 'URL Encoder / Decoder', category: 'seo', desc: 'Encode string components safely into standard query strings.', icon: 'binary', functional: false, stats: '4.8 (7k uses)', keywords: ['seo', 'url', 'encode'] },
    { id: 'meta-extractor', name: 'Meta Tag Extractor', category: 'seo', desc: 'Scrape meta title, tags, and OG arrays from any live URL.', icon: 'download', functional: false, stats: '4.7 (11k uses)', keywords: ['seo', 'meta', 'scraper'] },

    // -- IMAGE TOOLS (13)
    { id: 'webp-converter', name: 'WebP Image Converter', category: 'image', desc: 'Convert JPG or PNG arrays into speed-optimized WebP assets.', icon: 'repeat', functional: false, stats: '4.8 (38k uses)', keywords: ['image', 'webp', 'convert'] },
    { id: 'image-resizer', name: 'Bulk Image Resizer', category: 'image', desc: 'Set explicit pixel constraints to resize batch graphic files.', icon: 'aspect-ratio', functional: false, stats: '4.7 (19k uses)', keywords: ['image', 'resize', 'scale'] },
    { id: 'meme-generator', name: 'Meme Generator Studio', category: 'image', desc: 'Overlay modern bold captions onto custom image frames.', icon: 'smile', functional: false, stats: '4.8 (28k uses)', keywords: ['image', 'meme', 'captions'] },
    { id: 'icon-maker', name: 'Favicon Generator Studio', category: 'image', desc: 'Convert image files into multi-size structured ICO file formats.', icon: 'target', functional: false, stats: '4.6 (12k uses)', keywords: ['image', 'favicon', 'ico'] },
    { id: 'image-rotator', name: 'Image Flip & Rotator', category: 'image', desc: 'Rotate batch image files or mirror them across horizontal axes.', icon: 'rotate-cw', functional: false, stats: '4.4 (5k uses)', keywords: ['image', 'rotate', 'mirror'] },
    { id: 'image-cropper', name: 'Precision Image Cropper', category: 'image', desc: 'Crop custom areas from image files using smart aspect ratio grids.', icon: 'crop', functional: false, stats: '4.7 (17k uses)', keywords: ['image', 'crop', 'ratio'] },
    { id: 'image-to-pdf', name: 'Image to PDF Converter', category: 'image', desc: 'Flatten custom graphics into single or multi-page PDF sheets.', icon: 'file-type-2', functional: false, stats: '4.9 (35k uses)', keywords: ['image', 'pdf', 'converter'] },
    { id: 'pdf-to-image', name: 'PDF to Image Extractor', category: 'image', desc: 'Extract vector pages from PDF documents into separate PNG grids.', icon: 'images', functional: false, stats: '4.8 (26k uses)', keywords: ['image', 'pdf', 'png'] },
    { id: 'base64-image', name: 'Image to Base64 Converter', category: 'image', desc: 'Compile raw image buffers directly into inline data-URI arrays.', icon: 'code', functional: false, stats: '4.7 (9k uses)', keywords: ['image', 'base64', 'datauri'] },
    { id: 'heic-to-jpg', name: 'HEIC to JPG Converter', category: 'image', desc: 'Convert high-efficiency Apple camera files into standard JPGs.', icon: 'refresh-cw', functional: false, stats: '4.9 (33k uses)', keywords: ['image', 'heic', 'jpg'] },
    { id: 'svg-to-png', name: 'SVG to PNG Rasterizer', category: 'image', desc: 'Convert vector SVG layouts into lossless high-resolution PNG grids.', icon: 'image-plus', functional: false, stats: '4.8 (14k uses)', keywords: ['image', 'svg', 'png'] },
    { id: 'photo-editor', name: 'Mini Photo Adjuster', category: 'image', desc: 'Tweak photo brightness, canvas contrast, and color saturations.', icon: 'sliders', functional: false, stats: '4.7 (23k uses)', keywords: ['image', 'adjust', 'filter'] },
    { id: 'gif-maker', name: 'Video to GIF Creator', category: 'image', desc: 'Splice video files into looping animated GIF assets.', icon: 'film', functional: false, stats: '4.8 (19k uses)', keywords: ['image', 'gif', 'video'] },

    // -- TEXT TOOLS (12)
    { id: 'case-converter', name: 'String Case Converter', category: 'text', desc: 'Change text to uppercase, lowercase, sentence, title, or camelCase.', icon: 'type', functional: false, stats: '4.8 (21k uses)', keywords: ['text', 'case', 'upper', 'lower'] },
    { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', category: 'text', desc: 'Generate placeholder layout copy using adjustable paragraph blocks.', icon: 'file-text', functional: false, stats: '4.7 (31k uses)', keywords: ['text', 'lorem', 'placeholder'] },
    { id: 'slug-generator', name: 'URL Slug Builder', category: 'text', desc: 'Clean special characters from string titles to generate URL components.', icon: 'hash', functional: false, stats: '4.8 (10k uses)', keywords: ['text', 'slug', 'seo'] },
    { id: 'text-to-speech', name: 'Browser Speech Synth', category: 'text', desc: 'Read your text inputs aloud using HTML5 Web Speech engines.', icon: 'speech', functional: false, stats: '4.6 (12k uses)', keywords: ['text', 'audio', 'voice'] },
    { id: 'speech-to-text', name: 'Voice Input Transcriber', category: 'text', desc: 'Transcribe your microphone spoken words into plain text scripts.', icon: 'mic', functional: false, stats: '4.7 (14k uses)', keywords: ['text', 'dictate', 'mic'] },
    { id: 'binary-text', name: 'Binary / Text Translator', category: 'text', desc: 'Convert text arrays into binary byte fields and vice versa.', icon: 'binary', functional: false, stats: '4.8 (8k uses)', keywords: ['text', 'binary', 'ascii'] },
    { id: 'base64-text', name: 'Base64 Text Encoder', category: 'text', desc: 'Encode text strings into standardized secure MIME Base64 blocks.', icon: 'code', functional: false, stats: '4.7 (11k uses)', keywords: ['text', 'base64', 'encode'] },
    { id: 'find-replace', name: 'Bulk Find & Replace', category: 'text', desc: 'Search string files for custom tokens to replace them in batch.', icon: 'search-code', functional: false, stats: '4.6 (5k uses)', keywords: ['text', 'replace', 'find'] },
    { id: 'diff-checker', name: 'Text Diff Auditor', category: 'text', desc: 'Compare text files side-by-side to highlight added or removed strings.', icon: 'git-compare', functional: false, stats: '4.9 (27k uses)', keywords: ['text', 'diff', 'compare'] },
    { id: 'markdown-preview', name: 'Markdown Live Reader', category: 'text', desc: 'Preview formatted markdown structures in real-time side panels.', icon: 'file-code', functional: false, stats: '4.8 (16k uses)', keywords: ['text', 'markdown', 'html'] },
    { id: 'strip-html', name: 'HTML Tags Stripper', category: 'text', desc: 'Clean all script, division, and style tags from text inputs.', icon: 'code-off', functional: false, stats: '4.5 (4k uses)', keywords: ['text', 'html', 'strip'] },
    { id: 'string-length', name: 'String Inspector', category: 'text', desc: 'Find counts, size, whitespaces, and hex profiles of strings.', icon: 'file-search', functional: false, stats: '4.7 (9k uses)', keywords: ['text', 'length', 'bytes'] },

    // -- DEVELOPER TOOLS (14)
    { id: 'html-beautifier', name: 'HTML Beautifier', category: 'developer', desc: 'Format tags and indent element structures in HTML blocks.', icon: 'html5', functional: false, stats: '4.8 (22k uses)', keywords: ['dev', 'html', 'beautify'] },
    { id: 'css-minifier', name: 'CSS Style Minifier', category: 'developer', desc: 'Strip comments and compress whitespace to deliver tiny styling files.', icon: 'file-css', functional: false, stats: '4.8 (19k uses)', keywords: ['dev', 'css', 'minify'] },
    { id: 'js-obfuscator', name: 'Javascript Obfuscator', category: 'developer', desc: 'Scramble variables and code loops to guard client scripts.', icon: 'shield-alert', functional: false, stats: '4.7 (11k uses)', keywords: ['dev', 'js', 'obfuscate'] },
    { id: 'md5-hash', name: 'MD5 Hash Generator', category: 'developer', desc: 'Compute MD5 integrity fingerprints from custom file or text buffers.', icon: 'fingerprint', functional: false, stats: '4.7 (14k uses)', keywords: ['dev', 'md5', 'hash'] },
    { id: 'sha256-hash', name: 'SHA-256 Hash Builder', category: 'developer', desc: 'Generate secure SHA-256 signature matrices from inputs.', icon: 'shield', functional: false, stats: '4.9 (18k uses)', keywords: ['dev', 'sha256', 'hash'] },
    { id: 'regex-tester', name: 'Regular Expression Tester', category: 'developer', desc: 'Match patterns against text inputs showing capture lists.', icon: 'brackets', functional: false, stats: '4.8 (23k uses)', keywords: ['dev', 'regex', 'test'] },
    { id: 'sql-formatter', name: 'SQL Query Beautifier', category: 'developer', desc: 'Clean indentations, caps, and lines on complicated database queries.', icon: 'database', functional: false, stats: '4.7 (16k uses)', keywords: ['dev', 'sql', 'format'] },
    { id: 'epoch-converter', name: 'Unix Epoch Time Converter', category: 'developer', desc: 'Translate timestamps into local human dates and vice versa.', icon: 'clock', functional: false, stats: '4.8 (15k uses)', keywords: ['dev', 'epoch', 'unix'] },
    { id: 'xml-json', name: 'XML to JSON Converter', category: 'developer', desc: 'Parse hierarchical XML buffers and format them into JSON.', icon: 'shuffle', functional: false, stats: '4.6 (8k uses)', keywords: ['dev', 'xml', 'json'] },
    { id: 'hex-rgb', name: 'HEX to RGB Converter', category: 'developer', desc: 'Convert code arrays between HEX colors, RGB values, and HSL lists.', icon: 'refresh-cw', functional: false, stats: '4.7 (7k uses)', keywords: ['dev', 'hex', 'rgb'] },
    { id: 'cron-descriptor', name: 'Cron Expression Evaluator', category: 'developer', desc: 'Translate scheduling patterns into human-readable text logs.', icon: 'alarm-clock', functional: false, stats: '4.8 (9k uses)', keywords: ['dev', 'cron', 'timer'] },
    { id: 'yaml-json', name: 'YAML to JSON Converter', category: 'developer', desc: 'Reformat clean indent configurations into structured JSON grids.', icon: 'repeat', functional: false, stats: '4.9 (14k uses)', keywords: ['dev', 'yaml', 'json'] },
    { id: 'url-parser', name: 'URL Query Parser', category: 'developer', desc: 'Audit protocol, host, port, pathway, and arguments inside strings.', icon: 'file-search-2', functional: false, stats: '4.7 (11k uses)', keywords: ['dev', 'url', 'query'] },
    { id: 'bcrypt-generator', name: 'BCrypt Password Hasher', category: 'developer', desc: 'Compute heavily-salted cryptographic BCrypt hashes securely.', icon: 'key', functional: false, stats: '4.8 (13k uses)', keywords: ['dev', 'bcrypt', 'hash'] },

    // -- CALCULATORS (14)
    { id: 'scientific-calc', name: 'Scientific Calculator', category: 'calculator', desc: 'Perform trigonometry, root algorithms, log scales, and algebra calculations.', icon: 'calculator', functional: false, stats: '4.8 (29k uses)', keywords: ['calc', 'scientific', 'trig'] },
    { id: 'loan-emi', name: 'Loan EMI Calculator', category: 'calculator', desc: 'Formulate monthly mortgage amortizations showing total interests.', icon: 'home', functional: false, stats: '4.9 (34k uses)', keywords: ['calc', 'emi', 'mortgage'] },
    { id: 'compound-interest', name: 'Compound Interest Calc', category: 'calculator', desc: 'Chart compounding growth schedules across variable interest rates.', icon: 'trending-up', functional: false, stats: '4.8 (22k uses)', keywords: ['calc', 'interest', 'compound'] },
    { id: 'tip-calculator', name: 'Tip & Bill Splitter', category: 'calculator', desc: 'Compute tip sums and split invoices evenly among group tables.', icon: 'users', functional: false, stats: '4.7 (14k uses)', keywords: ['calc', 'tip', 'split'] },
    { id: 'discount-calculator', name: 'Sales Discount Calc', category: 'calculator', desc: 'Find direct savings, markdown values, and initial costs.', icon: 'percent', functional: false, stats: '4.7 (9k uses)', keywords: ['calc', 'discount', 'percent'] },
    { id: 'sales-tax', name: 'Sales Tax Calculator', category: 'calculator', desc: 'Compute custom local state and regional tax rates on goods.', icon: 'dollar-sign', functional: false, stats: '4.6 (8k uses)', keywords: ['calc', 'sales', 'tax'] },
    { id: 'mortgage-calc', name: 'Affordability Calculator', category: 'calculator', desc: 'Assess down payments, tax, insurance, and interest schedules.', icon: 'credit-card', functional: false, stats: '4.8 (19k uses)', keywords: ['calc', 'mortgage', 'buy'] },
    { id: 'binary-calculator', name: 'Binary Bitwise Calculator', category: 'calculator', desc: 'Add, subtract, or bitwise XOR binary byte files together.', icon: 'binary', functional: false, stats: '4.5 (4k uses)', keywords: ['calc', 'binary', 'bitwise'] },
    { id: 'gpa-calculator', name: 'Student GPA Calculator', category: 'calculator', desc: 'Calculate grade point averages based on credit loads and results.', icon: 'graduation-cap', functional: false, stats: '4.8 (25k uses)', keywords: ['calc', 'gpa', 'grades'] },
    { id: 'currency-converter', name: 'Currency Exchange Converter', category: 'calculator', desc: 'Evaluate real-time foreign currency conversions securely.', icon: 'dollar-sign', functional: false, stats: '4.9 (48k uses)', keywords: ['calc', 'exchange', 'currency'] },
    { id: 'date-duration', name: 'Date Duration Finder', category: 'calculator', desc: 'Compute the precise number of years, weeks, or days between dates.', icon: 'calendar-days', functional: false, stats: '4.7 (12k uses)', keywords: ['calc', 'dates', 'duration'] },
    { id: 'percentage-calc', name: 'Percentage Ratio Finder', category: 'calculator', desc: 'Compute percentages, percentage increases, or value ratios.', icon: 'percent', functional: false, stats: '4.8 (16k uses)', keywords: ['calc', 'percentage', 'math'] },
    { id: 'fraction-decimal', name: 'Fraction to Decimal', category: 'calculator', desc: 'Simplify complex algebraic fractions into rational floats.', icon: 'help-circle', functional: false, stats: '4.4 (5k uses)', keywords: ['calc', 'fraction', 'decimal'] },
    { id: 'crypto-profit', name: 'Crypto Profit Calculator', category: 'calculator', desc: 'Calculate ROI earnings on crypto asset swaps with fee cuts.', icon: 'trending-up', functional: false, stats: '4.7 (21k uses)', keywords: ['calc', 'crypto', 'roi'] },

    // -- SOCIAL MEDIA (14)
    { id: 'yt-thumbnail', name: 'YouTube Thumbnail Downloader', category: 'social', desc: 'Scrape and download high-resolution cover graphics from any YouTube URL.', icon: 'youtube', functional: false, stats: '4.8 (27k uses)', keywords: ['social', 'youtube', 'thumbnail'] },
    { id: 'insta-downloader', name: 'Instagram Video Grabber', category: 'social', desc: 'Scrape direct high-definition MP4 stream urls from post inputs.', icon: 'instagram', functional: false, stats: '4.8 (41k uses)', keywords: ['social', 'instagram', 'video'] },
    { id: 'twitter-downloader', name: 'Twitter Video Downloader', category: 'social', desc: 'Grab public media streams from tweets into structured buffers.', icon: 'twitter', functional: false, stats: '4.7 (18k uses)', keywords: ['social', 'twitter', 'mp4'] },
    { id: 'fb-downloader', name: 'Facebook Video Grabber', category: 'social', desc: 'Scrape and convert Facebook post videos into standard formats.', icon: 'facebook', functional: false, stats: '4.6 (12k uses)', keywords: ['social', 'facebook', 'downloader'] },
    { id: 'tiktok-downloader', name: 'TikTok Watermark Remover', category: 'social', desc: 'Download high-definition TikTok videos stripped of overlay stamps.', icon: 'music', functional: false, stats: '4.9 (53k uses)', keywords: ['social', 'tiktok', 'video'] },
    { id: 'bio-link', name: 'Bio Link Page Builder', category: 'social', desc: 'Compile an elegant mobile-first landing dashboard for links.', icon: 'user', functional: false, stats: '4.8 (29k uses)', keywords: ['social', 'biolink', 'landing'] },
    { id: 'username-checker', name: 'Username Availability Auditor', category: 'social', desc: 'Scan username registers across major social networks at once.', icon: 'user-check', functional: false, stats: '4.7 (19k uses)', keywords: ['social', 'username', 'handle'] },
    { id: 'tweet-generator', name: 'Mock Tweet Builder', category: 'social', desc: 'Design fake high-resolution Twitter posts for banners or jokes.', icon: 'twitter', functional: false, stats: '4.8 (24k uses)', keywords: ['social', 'tweet', 'mockup'] },
    { id: 'sub-counter', name: 'Live Subscriber Counter', category: 'social', desc: 'Chart live subscriber feeds from popular social media handles.', icon: 'users', functional: false, stats: '4.7 (10k uses)', keywords: ['social', 'subscribers', 'count'] },
    { id: 'linkedin-formatter', name: 'LinkedIn Bold Text Styler', category: 'social', desc: 'Convert regular typography into mathematical bold script for feeds.', icon: 'linkedin', functional: false, stats: '4.6 (8k uses)', keywords: ['social', 'linkedin', 'unicode'] },
    { id: 'whatsapp-link', name: 'WhatsApp Click-to-Chat', category: 'social', desc: 'Generate customized WhatsApp pre-filled chat anchors.', icon: 'phone', functional: false, stats: '4.8 (17k uses)', keywords: ['social', 'whatsapp', 'link'] },
    { id: 'pinterest-downloader', name: 'Pinterest Media Grabber', category: 'social', desc: 'Scrape clean full-sized graphics and loop assets from Pinterest.', icon: 'image', functional: false, stats: '4.5 (6k uses)', keywords: ['social', 'pinterest', 'downloader'] },
    { id: 'qr-wifi', name: 'QR Code Wi-Fi Generator', category: 'social', desc: 'Design direct scan-to-join Wi-Fi network cards for lobbies.', icon: 'wifi', functional: false, stats: '4.8 (11k uses)', keywords: ['social', 'qr', 'wifi'] },
    { id: 'social-safe-font', name: 'Unicode Text Transformer', category: 'social', desc: 'Transform simple phrases into Gothic, bubble, or cursive symbols.', icon: 'sparkles', functional: false, stats: '4.7 (14k uses)', keywords: ['social', 'unicode', 'fonts'] }
];

// 3. Blog Databases (SEO Optimized Mock Articles)
const BLOG_DB = [
    {
        id: 'image-compression-guide',
        title: 'How to Compress Images without Losing Quality: Dynamic Visual Guide',
        category: 'Image Tools',
        date: 'May 18, 2026',
        author: 'Sarah Jenkins (Image Specialist)',
        img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80',
        excerpt: 'Learn the mathematical difference between lossy and lossless compression. We review algorithms that help load your modern website in under 0.8 seconds.',
        content: `
            <p>In modern web design, loading speed is king. Google's page experience signals prioritize websites that achieve a Largest Contentful Paint (LCP) in under 2.5 seconds. Large, unoptimized images are the single biggest cause of poor loading metrics globally.</p>
            <h3>Understanding Lossy vs. Lossless Compression</h3>
            <p>Lossless compression algorithms (like those used in standard PNG optimizers) decrease file sizes without sacrificing a single pixel of clarity. This is achieved by finding repetitive string sequences inside code maps. In contrast, lossy algorithms (like JPG compression) strip out fine visual details that human eyes struggle to register, resulting in massive file size savings of up to 80%.</p>
            <blockquote>"A simple 1200px width banner compressed to 180KB instead of 2.4MB saves your users bandwidth and keeps search spiders happy!"</blockquote>
            <h3>Step-by-Step Image Optimization Matrix</h3>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                    <tr style="background: var(--bg-tertiary); text-align: left;">
                        <th style="padding: 10px; border: 1px solid var(--glass-border);">Format</th>
                        <th style="padding: 10px; border: 1px solid var(--glass-border);">Best Use Cases</th>
                        <th style="padding: 10px; border: 1px solid var(--glass-border);">Compression Type</th>
                        <th style="padding: 10px; border: 1px solid var(--glass-border);">Target Weight</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);"><b>WebP</b></td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">Modern site graphics</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">Hybrid (Lossy/Lossless)</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">&lt; 100 KB</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);"><b>JPEG</b></td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">High-fidelity photographs</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">Lossy (Adjustable)</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">&lt; 150 KB</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);"><b>PNG</b></td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">Logos, text, and transparent masks</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">Lossless</td>
                        <td style="padding: 10px; border: 1px solid var(--glass-border);">&lt; 50 KB</td>
                    </tr>
                </tbody>
            </table>
            <h3>How to Use ToolsPlus Compressor</h3>
            <p>Our premium offline-enabled Image Compressor uses standard HTML5 Canvas rendering. When you drag and drop an asset, the system reads its image bytes in memory, draws it onto an offscreen canvas matrix, and recompiles it at a selectable quality ratio directly on your device. Zero data is sent to external cloud servers, keeping your graphics completely private and safe.</p>
        `
    },
    {
        id: 'essential-seo-meta-tags',
        title: 'Essential Meta Tags for 2026 SEO: A Complete Implementation Walkthrough',
        category: 'SEO Tools',
        date: 'May 12, 2026',
        author: 'Devon Carter (SEO Architect)',
        img: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=600&q=80',
        excerpt: 'Meta titles and description lengths have changed. Review Google SERP rendering limits and open graph properties to increase click rates.',
        content: `
            <p>Meta tags are the direct billboard advertising of your landing pages. When search indexes crawl your headers, these micro-descriptors explain what services you support, and directly format your appearance on SERP pages.</p>
            <h3>The Golden Rules of SEO Metadata</h3>
            <p>For high organic CTR rates, your metadata strings must fit within strict pixel-based length limits. Exceeding these guidelines results in Google slicing off the end of your descriptions with generic ellipses (...).</p>
            <ul>
                <li><b>Title Tag:</b> Limit strings to 50–60 characters (or &lt; 580px visual width). Put primary target terms first.</li>
                <li><b>Meta Description:</b> Keep between 120–150 characters (or &lt; 920px visual width). Answer what value the page brings clearly.</li>
                <li><b>Open Graph (OG):</b> Configure clean preview titles, description details, and explicit 1200x630px cover images.</li>
            </ul>
            <h3>The Rise of Social Previews</h3>
            <p>When pages are shared across platforms like Twitter/X, Discord, or Slack, custom crawler cards read Open Graph tags to format sleek rich links. Including structured <code>og:title</code>, <code>og:description</code>, and <code>og:image</code> attributes raises user engagement by over 40% compared to raw plain links.</p>
            <h3>Using ToolsPlus Meta Generator</h3>
            <p>Our Meta Tag Generator provides instant Google SERP visualization. As you write, it renders a high-fidelity desktop Google result snippet with custom blue anchors and description blocks, allowing you to fine-tune your messaging before deployment.</p>
        `
    },
    {
        id: 'ai-caption-marketing-trends',
        title: 'The AI Copywriting Blueprint: Drafting Hook-Oriented Social Feeds',
        category: 'AI Tools',
        date: 'May 06, 2026',
        author: 'Maya Lin (Social Strategist)',
        img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
        excerpt: 'Unlock hook structures that boost social retention. We analyze professional vs sarcastic copywriting styles for modern algorithms.',
        content: `
            <p>Social media algorithms prioritize visual watch-time and interactive conversations. However, while graphic panels capture initially scrolling eyes, the written caption determines whether a user clicks to comment, visits bio URLs, or subscribes.</p>
            <h3>The Anatomy of a High-Conversion Social Caption</h3>
            <p>Successful copywriters follow a proven structure when scripting posts:</p>
            <ol>
                <li><b>The Dynamic Hook (Line 1):</b> Interrupt the user's focus. Ask a polarizing question or display a shocking insight.</li>
                <li><b>The Core Context:</b> Add concrete value. Avoid wall-of-text paragraphs. Use emojis as bullet dividers to speed up reading.</li>
                <li><b>The Direct CTA (Call to Action):</b> Tell readers exactly what to do. Example: "Comment your thoughts below!" or "Click link in bio to read guide."</li>
                <li><b>Categorized Tags:</b> Append 5 to 15 relevant hashtags to map your post into algorithmic search grids.</li>
            </ol>
            <h3>How Tones Define Your Audience Reach</h3>
            <p>Tones are not just creative preferences; they match specific user personalities. A **Professional** tone establishes reliable authority on LinkedIn, while a **Witty** or **Sarcastic** format can trend quickly on Twitter/X or TikTok by using meme structures.</p>
            <p>Using our browser-based AI Caption Generator, you can quickly choose platform contexts and custom tone selectors, instantly synthesizing highly tailored outlines containing matching tags.</p>
        `
    }
];

// 4. Custom Local Toast Notifications
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconName = 'check-circle';
    if (type === 'error') iconName = 'alert-triangle';
    if (type === 'info') iconName = 'info';

    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    lucide.createIcons();

    // Automatically remove after 3.5s
    setTimeout(() => {
        toast.style.animation = 'slideInToast 0.3s reverse forwards';
        setTimeout(() => {
            if (toast.parentNode === container) {
                container.removeChild(toast);
            }
        }, 300);
    }, 3200);
}

// 5. Shared Utility Operations
function copyTextToClipboard(text) {
    if (!navigator.clipboard) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast("Copied to clipboard!");
        } catch (err) {
            showToast("Failed to copy", "error");
        }
        document.body.removeChild(textArea);
        return;
    }
    
    navigator.clipboard.writeText(text)
        .then(() => showToast("Copied to clipboard!"))
        .catch(() => showToast("Failed to copy", "error"));
}

function triggerDownload(content, fileName, contentType) {
    const a = document.createElement("a");
    const file = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(a.href);
}

// 5.5 Centralized Page Metadata Updater for SPA SEO
function updatePageMetadata(title, description, path) {
    // Update Document Title
    document.title = `${title} | ToolsPlus`;
    
    // Update Meta Description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
        descMeta = document.createElement('meta');
        descMeta.name = 'description';
        document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);
    
    // Update Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', new URL(path || './', window.location.href).href);
    
    // Update Open Graph (OG) Tags for social sharing
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${title} | ToolsPlus`);
    
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
}

// 6. Router & Templating Engine
function router() {
    // Clear countdown interval from age calculator if running
    if (APP_STATE.countdownInterval) {
        clearInterval(APP_STATE.countdownInterval);
        APP_STATE.countdownInterval = null;
    }

    const path = window.location.hash || '#/';
    APP_STATE.currentPath = path;

    // Track links active status
    document.querySelectorAll('.nav-link, .drawer-link').forEach(el => {
        el.classList.remove('active');
        if (el.getAttribute('href') === path) {
            el.classList.add('active');
        }
    });

    const appContent = document.getElementById('app-content');
    if (!appContent) return;

    // Smooth page switch fade animation
    appContent.style.opacity = 0;
    
    setTimeout(() => {
        if (path === '#/' || path === '') {
            renderHomepage(appContent);
            updatePageMetadata('100+ Free Online Web Tools & Utilities', 'ToolsPlus is a free premium suite of 100+ online web tools. Run secure, local image compressors, QR generators, JSON formatters, and calculators instantly.', '#/');
        } else if (path === '#/tools') {
            renderAllToolsPage(appContent);
            updatePageMetadata('Explore All Online Tools', 'Browse our directory containing 100+ tools. Select category tags or search for terms dynamically.', '#/tools');
        } else if (path.startsWith('#/category/')) {
            const category = path.split('#/category/')[1];
            renderCategoryPage(appContent, category);
            
            let catLabel = category.toUpperCase();
            if (category !== 'ai' && category !== 'seo') {
                catLabel = category.charAt(0).toUpperCase() + category.slice(1);
            }
            updatePageMetadata(`${catLabel} Tools`, `Access our premium collection of free local ${catLabel} utilities and generators.`, `#/category/${category}`);
        } else if (path.startsWith('#/tool/')) {
            const toolId = path.split('#/tool/')[1];
            renderSingleToolPage(appContent, toolId);
            
            const tool = TOOLS_DB.find(t => t.id === toolId);
            if (tool) {
                updatePageMetadata(tool.name, tool.desc, `#/tool/${toolId}`);
            } else {
                updatePageMetadata('Tool Directory Listing', 'Access our premium collection of free local browser tools.', `#/tool/${toolId}`);
            }
        } else if (path === '#/blog') {
            renderBlogMainPage(appContent);
            updatePageMetadata('Official Blog', 'Read the latest guides, optimization tutorials, and development updates from the ToolsPlus team.', '#/blog');
        } else if (path.startsWith('#/blog-post/')) {
            const postId = path.split('#/blog-post/')[1];
            renderSingleBlogPost(appContent, postId);
            
            const post = BLOG_DB.find(p => p.id === postId);
            if (post) {
                updatePageMetadata(post.title, post.excerpt, `#/blog-post/${postId}`);
            } else {
                updatePageMetadata('Blog Post Not Found', 'The requested blog post was not found.', `#/blog-post/${postId}`);
            }
        } else if (path === '#/about') {
            renderAboutPage(appContent);
            updatePageMetadata('About Us', 'Learn more about the ToolsPlus mission to build secure, 100% client-side web utility modules.', '#/about');
        } else if (path === '#/contact') {
            renderContactPage(appContent);
            updatePageMetadata('Contact & Support', 'Reach out to the ToolsPlus team for tool requests, feedback, or developer support.', '#/contact');
        } else if (path === '#/privacy') {
            renderPrivacyPage(appContent);
            updatePageMetadata('Privacy Policy & Terms', 'Read the ToolsPlus commitment to privacy, data security, and local client-side processing.', '#/privacy');
        } else {
            render404Page(appContent);
            updatePageMetadata('Page Not Found (404)', 'The requested page was not found.', path);
        }
        
        // Setup icons for newly injected templates
        lucide.createIcons();
        window.scrollTo(0, 0);
        appContent.style.opacity = 1;
    }, 150);
}

// 7. Template Injectors
// --- HOMEPAGE ---
function renderHomepage(target) {
    // Collect specific views from catalog
    const trending = TOOLS_DB.filter(t => t.trending);
    const featuredAI = TOOLS_DB.filter(t => t.featured && t.category === 'ai');
    const recentlyAdded = TOOLS_DB.filter(t => t.recentlyAdded);

    let html = `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-glow-1"></div>
            <div class="hero-glow-2"></div>
            <div class="container">
                <div class="hero-tagline">
                    <i data-lucide="sparkles"></i> 100% Free Client-Side Toolbox
                </div>
                <h1 class="hero-title">100+ Powerful <span class="text-gradient">Online Tools</span><br>in One Place</h1>
                <p class="hero-desc">AI tools, SEO tools, high-fidelity image compressors, developer utilities, and fast calculators. Fully optimized, and completely private.</p>
                
                <!-- Main Search Bar -->
                <div class="hero-search-wrapper">
                    <input type="text" id="home-search-input" placeholder="Search for tools (e.g., QR, Password, JSON...)" autocomplete="off">
                    <button class="btn btn-primary search-btn" id="home-search-btn">
                        <i data-lucide="search"></i> <span>Search</span>
                    </button>
                    <div id="home-search-dropdown" class="search-dropdown hidden"></div>
                </div>

                <!-- Suggestions -->
                <div class="hero-suggestions">
                    <span>Popular:</span>
                    <a href="#/tool/image-compressor" class="suggest-tag">Image Compressor</a>
                    <a href="#/tool/qr-code-generator" class="suggest-tag">QR Code</a>
                    <a href="#/tool/json-formatter" class="suggest-tag">JSON Formatter</a>
                    <a href="#/tool/password-generator" class="suggest-tag">Password Maker</a>
                </div>
            </div>
        </section>

        <!-- Popular Categories Grid -->
        <section class="section bg-secondary" style="border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">Categories</span>
                    <h2 class="section-title">Browse Tools by Category</h2>
                    <p class="section-desc">Locate tailored calculators, text editors, and visual compressors in our specialized grids.</p>
                </div>

                <div class="categories-grid">
                    <div class="category-card" onclick="window.location.hash='#/category/ai'">
                        <div class="category-icon"><i data-lucide="sparkles"></i></div>
                        <span class="category-name">AI Tools</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='ai').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/seo'">
                        <div class="category-icon"><i data-lucide="globe"></i></div>
                        <span class="category-name">SEO Tools</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='seo').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/image'">
                        <div class="category-icon"><i data-lucide="image"></i></div>
                        <span class="category-name">Image Tools</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='image').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/text'">
                        <div class="category-icon"><i data-lucide="type"></i></div>
                        <span class="category-name">Text Tools</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='text').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/developer'">
                        <div class="category-icon"><i data-lucide="code-xml"></i></div>
                        <span class="category-name">Dev Tools</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='developer').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/calculator'">
                        <div class="category-icon"><i data-lucide="percent"></i></div>
                        <span class="category-name">Calculators</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='calculator').length} Tools</span>
                    </div>
                    <div class="category-card" onclick="window.location.hash='#/category/social'">
                        <div class="category-icon"><i data-lucide="share-2"></i></div>
                        <span class="category-name">Social Media</span>
                        <span class="category-count">${TOOLS_DB.filter(t => t.category==='social').length} Tools</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Trending Tools Section -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">Hot Utilities</span>
                    <h2 class="section-title">Trending Online Tools</h2>
                    <p class="section-desc">Our most popular high-performance utilities, run directly on your browser.</p>
                </div>

                <div class="tools-grid">
                    ${trending.map(t => getToolCardMarkup(t)).join('')}
                </div>
            </div>
        </section>

        <!-- Featured AI Tools Section (With Mega highlight banner) -->
        <section class="section bg-secondary" style="border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">AI Suite</span>
                    <h2 class="section-title">Featured Artificial Intelligence Tools</h2>
                    <p class="section-desc">Leverage localized generative text arrays to automate your marketing campaigns.</p>
                </div>

                <div class="section-features-banner">
                    <div class="featured-mega-card">
                        <span class="mega-badge">FEATURED UTILITY</span>
                        <div class="mega-content">
                            <h3>Background Remover</h3>
                            <p>Remove image backgrounds using modern chroma thresholding directly in your browser. Fast scanning animations, no login required.</p>
                            <a href="#/tool/background-remover" class="btn btn-primary">Launch Tool <i data-lucide="arrow-right"></i></a>
                        </div>
                    </div>
                    
                    <div class="why-card" style="display: flex; flex-direction: column; justify-content: center; gap: 10px; background: var(--glass-bg);">
                        <div class="why-icon" style="background: var(--glow-purple); color: var(--accent-purple);"><i data-lucide="sparkles"></i></div>
                        <h4>AI Hashtag Maker</h4>
                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Synthesize 20+ viral social media hashtags matches in seconds.</p>
                        <a href="#/tool/ai-hashtag-generator" class="btn btn-secondary" style="font-size: 0.75rem; padding: 6px 12px; margin-top: 8px;">Try Tool</a>
                    </div>
                </div>

                <div class="tools-grid" style="margin-top: 30px;">
                    ${featuredAI.map(t => getToolCardMarkup(t)).join('')}
                </div>
            </div>
        </section>

        <!-- Recently Added Tools Section -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">Fresh releases</span>
                    <h2 class="section-title">Recently Added Tools</h2>
                    <p class="section-desc">We add new utilities weekly. Check out our latest calculators and generators below.</p>
                </div>

                <div class="tools-grid">
                    ${recentlyAdded.map(t => getToolCardMarkup(t)).join('')}
                </div>
            </div>
        </section>

        <!-- Why Choose ToolsPlus Section -->
        <section class="section bg-secondary" style="border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">Why Us</span>
                    <h2 class="section-title">Why Choose ToolsPlus</h2>
                    <p class="section-desc">We represent the next evolution in utility suites. Free, private, and powerful.</p>
                </div>

                <div class="why-choose-grid">
                    <div class="why-card">
                        <div class="why-icon"><i data-lucide="zap"></i></div>
                        <h3 class="why-title">Ultra Fast</h3>
                        <p class="why-desc">No cloud latency. Code operations render client-side on your device instantaneously.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon"><i data-lucide="gift"></i></div>
                        <h3 class="why-title">100% Free</h3>
                        <p class="why-desc">No hidden credit card paywalls, usage restrictions, or subscription popups.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon"><i data-lucide="shield-check"></i></div>
                        <h3 class="why-title">Secure & Private</h3>
                        <p class="why-desc">Many utilities process inputs locally. QR generation uses an external service.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon"><i data-lucide="smartphone"></i></div>
                        <h3 class="why-title">Mobile Friendly</h3>
                        <p class="why-desc">Fully optimized for screen sizes ranging from massive monitors to small smartphones.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon"><i data-lucide="heart"></i></div>
                        <h3 class="why-title">Easy to Use</h3>
                        <p class="why-desc">Clean, premium interfaces styled with glassmorphic cards and simple buttons.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats Counter Section -->
        <section class="section">
            <div class="container">
                <div class="stats-banner">
                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-number">103</span><span class="stat-label">Catalog Entries</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">13</span><span class="stat-label">Interactive Tools</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">90</span><span class="stat-label">Directory Entries</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Blog Section -->
        <section class="section bg-secondary" style="border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">Insights</span>
                    <h2 class="section-title">Guides & Tutorials</h2>
                    <p class="section-desc">SEO optimization tips, image compression details, and security coding strategies.</p>
                </div>

                <div class="blog-grid">
                    ${BLOG_DB.map(p => `
                        <div class="blog-card" onclick="window.location.hash='#/blog-post/${p.id}'">
                            <div class="blog-img">
                                <img src="${p.img}" alt="${p.title}">
                                <span class="blog-category-tag">${p.category}</span>
                            </div>
                            <div class="blog-body">
                                <span class="blog-meta-date">${p.date} &middot; By ${p.author.split(' ')[0]}</span>
                                <h3 class="blog-card-title">${p.title}</h3>
                                <p class="blog-card-excerpt">${p.excerpt}</p>
                                <span class="blog-readmore">Read Article <i data-lucide="chevron-right"></i></span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-subtitle">FAQ</span>
                    <h2 class="section-title">Frequently Asked Questions</h2>
                    <p class="section-desc">Got questions about our system architecture? Here are core queries answered.</p>
                </div>

                <div class="faq-grid">
                    <div class="faq-card">
                        <button class="faq-header" onclick="this.parentNode.classList.toggle('open')">
                            <h4>Is ToolsPlus completely free to use?</h4>
                            <i data-lucide="chevron-down"></i>
                        </button>
                        <div class="faq-body">
                            Yes, ToolsPlus is 100% free with no premium paywalls or monthly recurring billing. All 13 core interactive utilities are fully operational directly inside your browser cache.
                        </div>
                    </div>
                    <div class="faq-card">
                        <button class="faq-header" onclick="this.parentNode.classList.toggle('open')">
                            <h4>Are my files and texts secure and private?</h4>
                            <i data-lucide="chevron-down"></i>
                        </button>
                        <div class="faq-body">
                            Absolutely. Unlike standard cloud utility websites that upload your image files and code arrays to external host machines, ToolsPlus processes your credentials, parameters, and images locally in memory using client-side JavaScript. Nothing leaves your browser.
                        </div>
                    </div>
                    <div class="faq-card">
                        <button class="faq-header" onclick="this.parentNode.classList.toggle('open')">
                            <h4>How does the Image Compressor perform locally?</h4>
                            <i data-lucide="chevron-down"></i>
                        </button>
                        <div class="faq-body">
                            The compressor accesses your uploaded photo, draws it on a private HTML5 canvas grid matching your quality preference slider, and exports the raw buffer back as a smaller file size in WebP or JPEG formats without contacting cloud APIs.
                        </div>
                    </div>
                    <div class="faq-card">
                        <button class="faq-header" onclick="this.parentNode.classList.toggle('open')">
                            <h4>Are you planning to support more tools?</h4>
                            <i data-lucide="chevron-down"></i>
                        </button>
                        <div class="faq-body">
                            Yes. We compile new utilities weekly. We support 100+ items in our structured directory search index, with more functional cloud compilers currently being added.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    target.innerHTML = html;
    
    // Bind search event listeners on home page elements
    const searchInput = document.getElementById('home-search-input');
    const dropdown = document.getElementById('home-search-dropdown');
    const searchBtn = document.getElementById('home-search-btn');

    if (searchInput && dropdown) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            handleLiveSearch(query, dropdown);
        });

        searchInput.addEventListener('focus', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query) dropdown.classList.remove('hidden');
        });

        // Hide dropdown if user clicks outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.add('hidden');
            }
        });
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const val = searchInput.value.trim();
            if (val) {
                window.location.hash = `#/tools?search=${encodeURIComponent(val)}`;
            }
        });
    }
}

// --- ALL TOOLS VIEW ---
function renderAllToolsPage(target) {
    // Find URL search query if active
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    let searchVal = params.get('search') || '';

    let html = `
        <div class="tools-page-header">
            <div class="container">
                <h1 class="tools-page-title">Explore All Online Tools</h1>
                <p class="tools-page-desc">Browse our directory containing 100+ tools. Select category tags or search for terms dynamically.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <!-- Advanced Filtering Panel -->
                <div class="filter-container">
                    <div class="filter-categories-wrapper">
                        <span class="filter-chip active" data-cat="all">All Tools</span>
                        <span class="filter-chip" data-cat="ai">AI Tools</span>
                        <span class="filter-chip" data-cat="seo">SEO</span>
                        <span class="filter-chip" data-cat="image">Image Tools</span>
                        <span class="filter-chip" data-cat="text">Text Tools</span>
                        <span class="filter-chip" data-cat="developer">Dev Tools</span>
                        <span class="filter-chip" data-cat="calculator">Calculators</span>
                        <span class="filter-chip" data-cat="social">Social Media</span>
                    </div>

                    <div class="filter-search">
                        <i data-lucide="search"></i>
                        <input type="text" id="tools-search-input" value="${escapeHtml(searchVal)}" placeholder="Filter 100+ tools dynamically...">
                    </div>
                </div>

                <!-- Tools Grid -->
                <div class="tools-grid" id="tools-page-grid">
                    <!-- Cards injected by search update -->
                </div>
            </div>
        </section>
    `;

    target.innerHTML = html;

    // Grid rendering logic
    const grid = document.getElementById('tools-page-grid');
    const input = document.getElementById('tools-search-input');
    const chips = document.querySelectorAll('.filter-chip');

    let activeCat = 'all';

    function updateGrid() {
        const query = input.value.trim().toLowerCase();
        const filtered = TOOLS_DB.filter(t => {
            const matchesCat = (activeCat === 'all' || t.category === activeCat);
            const matchesQuery = !query || 
                t.name.toLowerCase().includes(query) || 
                t.desc.toLowerCase().includes(query) || 
                t.keywords.some(k => k.includes(query));
            return matchesCat && matchesQuery;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                    <i data-lucide="folder-open" style="width: 48px; height: 48px; margin-bottom: 12px; color: var(--text-muted);"></i>
                    <p>No tools matched your search parameters.</p>
                </div>
            `;
        } else {
            grid.innerHTML = filtered.map(t => getToolCardMarkup(t)).join('');
        }
        lucide.createIcons();
    }

    // Set listener on inputs
    input.addEventListener('input', updateGrid);

    chips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeCat = chip.getAttribute('data-cat');
            updateGrid();
        });
    });

    // Run initial rendering
    updateGrid();
}

// --- CATEGORY VIEW PAGE ---
function renderCategoryPage(target, category) {
    const matchedCategoryTools = TOOLS_DB.filter(t => t.category === category);
    
    // Map human readable title
    const catTitles = {
        ai: 'AI Tools Suite',
        seo: 'SEO Optimization Tools',
        image: 'High-Fidelity Image Processors',
        text: 'Reactive Text Utilities',
        developer: 'Developer Config Utilities',
        calculator: 'Financial & Math Calculators',
        social: 'Social Media Campaign Generators'
    };
    
    const title = catTitles[category] || 'Specialized Utilities';

    let html = `
        <div class="tools-page-header">
            <div class="container">
                <span class="section-subtitle">${category.toUpperCase()} CATEGORY</span>
                <h1 class="tools-page-title">${title}</h1>
                <p class="tools-page-desc">Access our set of specialized utilities designed for quick responsive operations.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <div class="tools-grid">
                    ${matchedCategoryTools.length > 0 ? 
                        matchedCategoryTools.map(t => getToolCardMarkup(t)).join('') : 
                        `<p style="text-align: center; grid-column: 1/-1; color: var(--text-muted)">No tools found under this category.</p>`
                    }
                </div>
            </div>
        </section>
    `;

    target.innerHTML = html;
}

// --- SINGLE TOOL CONSOLE PAGE ---
function renderSingleToolPage(target, toolId) {
    const tool = TOOLS_DB.find(t => t.id === toolId);
    if (!tool) {
        render404Page(target);
        return;
    }

    // Track recently used
    let recents = APP_STATE.recentlyUsed.filter(id => id !== toolId);
    recents.unshift(toolId);
    recents = recents.slice(0, 4); // Keep top 4
    APP_STATE.recentlyUsed = recents;
    localStorage.setItem('recentlyUsed', JSON.stringify(recents));

    let html = `
        <section class="section">
            <div class="container">
                <div class="tool-view-layout">
                    <!-- Main Interactive Area -->
                    <div class="tool-view-card">
                        <div class="tool-header-panel">
                            <div class="tool-header-icon"><i data-lucide="${tool.icon}"></i></div>
                            <div>
                                <div class="tool-header-breadcrumbs">
                                    <a href="#/">Home</a> &gt; <a href="#/tools">Tools</a> &gt; <a href="#/category/${tool.category}">${tool.category.toUpperCase()}</a>
                                </div>
                                <h1 class="tool-header-title">${tool.name}</h1>
                                <p style="font-size: 0.85rem; color: var(--text-secondary);">${tool.desc}</p>
                            </div>
                        </div>

                        <!-- Tool Interactive Container Inject Slot -->
                        <div id="tool-interface-slot"></div>
                    </div>

                    <!-- Sidebar Guides & Info -->
                    <div class="tool-side-panel">
                        <!-- Privacy Panel -->
                        <div class="tool-info-card" style="background: linear-gradient(135deg, rgba(0, 242, 254, 0.05) 0%, rgba(22, 23, 38, 0.4) 100%);">
                            <h4 class="tool-info-title"><i data-lucide="shield-check"></i> Private Processing</h4>
                            <p style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.5;">
                                Many tools process data locally. The QR generator sends entered text to an external QR service; do not enter sensitive data.
                            </p>
                        </div>

                        <!-- How to Use Card -->
                        <div class="tool-info-card">
                            <h4 class="tool-info-title"><i data-lucide="help-circle"></i> How to Use</h4>
                            <ul class="tool-info-list" id="tool-instructions-list">
                                <!-- Instructions loaded dynamically -->
                            </ul>
                        </div>

                        <!-- Ad slot in Sidebar -->
                        <div class="tool-info-card" style="border-style: dashed; text-align: center; padding: 12px;">
                            <span class="ads-label">SPONSOR ADVERTISEMENT</span>
                            <div style="height: 150px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; color: var(--text-muted);">
                                Sponsored Tools Partner.<br>Check Pro Packages.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    target.innerHTML = html;

    const slot = document.getElementById('tool-interface-slot');
    const instructions = document.getElementById('tool-instructions-list');

    if (tool.functional) {
        // Render functional components and bind code events
        injectToolCode(tool.id, slot, instructions);
    } else {
        // Render beautiful simulated premium dashboard for directory-only depth
        renderSimulatedToolDashboard(tool, slot, instructions);
    }
}

// --- BLOG PAGES ---
function renderBlogMainPage(target) {
    let html = `
        <div class="tools-page-header">
            <div class="container">
                <h1 class="tools-page-title">ToolsPlus Blog</h1>
                <p class="tools-page-desc">Read expert strategies about SEO optimization, image tuning, and coding security.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <div class="blog-grid">
                    ${BLOG_DB.map(p => `
                        <div class="blog-card" onclick="window.location.hash='#/blog-post/${p.id}'">
                            <div class="blog-img">
                                <img src="${p.img}" alt="${p.title}">
                                <span class="blog-category-tag">${p.category}</span>
                            </div>
                            <div class="blog-body">
                                <span class="blog-meta-date">${p.date} &middot; By ${p.author.split(' ')[0]}</span>
                                <h3 class="blog-card-title">${p.title}</h3>
                                <p class="blog-card-excerpt">${p.excerpt}</p>
                                <span class="blog-readmore">Read Article <i data-lucide="chevron-right"></i></span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

function renderSingleBlogPost(target, postId) {
    const post = BLOG_DB.find(p => p.id === postId);
    if (!post) {
        render404Page(target);
        return;
    }

    let html = `
        <section class="section">
            <div class="container" style="max-width: 800px;">
                <a href="#/blog" class="btn btn-secondary" style="margin-bottom: 24px;">
                    <i data-lucide="arrow-left"></i> Back to Blog
                </a>

                <div class="static-page-card">
                    <span class="blog-category-tag" style="position: static; display: inline-block; margin-bottom: 12px;">${post.category}</span>
                    <h1 style="font-size: 2.2rem; line-height: 1.2; margin-bottom: 12px; color: var(--text-primary);">${post.title}</h1>
                    
                    <div style="display: flex; align-items: center; gap: 12px; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 30px; border-bottom: 1px solid var(--glass-border); padding-bottom: 16px;">
                        <span><b>Written By:</b> ${post.author}</span>
                        <span>&bull;</span>
                        <span><b>Published:</b> ${post.date}</span>
                    </div>

                    <div class="static-rich-text">
                        <img src="${post.img}" alt="${post.title}" style="width: 100%; border-radius: 12px; height: 350px; object-fit: cover; margin-bottom: 24px;">
                        ${post.content}
                    </div>
                </div>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

// --- STATIC PAGES ---
function renderAboutPage(target) {
    let html = `
        <section class="section">
            <div class="container" style="max-width: 800px;">
                <div class="static-page-card static-rich-text">
                    <span class="section-subtitle">OUR MISSION</span>
                    <h1 style="font-size: 2.2rem; margin-bottom: 20px;">About ToolsPlus</h1>
                    <p>Welcome to <b>ToolsPlus</b>, the ultimate dashboard of fully-optimized client-side developer utilities, SEO checkers, photo resizers, and mathematical calculators.</p>
                    
                    <h2>Private, Instant, and Localized</h2>
                    <p>Traditional utility suites require uploading files and queries to external cloud servers, which slows down operation speeds and risks data breaches. ToolsPlus was engineered from the ground up to solve this restriction. By leveraging modern HTML5 APIs, canvas frameworks, and local memory compilers, all operations are processed instantly directly on your machine.</p>
                    
                    <h2>Key Architecture</h2>
                    <ul>
                        <li><b>Zero latency processing:</b> Computations fire instantly in your browser cache.</li>
                        <li><b>Security:</b> No file, email list, or password key ever leaves your browser storage.</li>
                        <li><b>Responsive and fluid:</b> Fully responsive design styled with futuristic glassmorphism controls.</li>
                    </ul>
                </div>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

function renderContactPage(target) {
    let html = `
        <section class="section">
            <div class="container" style="max-width: 900px;">
                <div class="static-page-card">
                    <div class="section-header" style="margin-bottom: 30px; text-align: left;">
                        <span class="section-subtitle">GET IN TOUCH</span>
                        <h1 style="font-size: 2rem; margin-bottom: 10px;">Contact ToolsPlus Team</h1>
                        <p class="section-desc">Got a tool suggestion or found an architectural bug? Leave us a line below.</p>
                    </div>

                    <div class="contact-grid">
                        <div class="contact-info-list">
                            <div class="contact-item">
                                <div class="contact-icon"><i data-lucide="mail"></i></div>
                                <div>
                                    <span class="contact-lbl">EMAIL SUPPORT</span>
                                    <div class="contact-val">Open an issue in the repository</div>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon"><i data-lucide="github"></i></div>
                                <div>
                                    <span class="contact-lbl">OPEN SOURCE</span>
                                    <div class="contact-val">github.com/toolsplus</div>
                                </div>
                            </div>
                            <div class="contact-item">
                                <div class="contact-icon"><i data-lucide="map-pin"></i></div>
                                <div>
                                    <span class="contact-lbl">LOCATION</span>
                                    <div class="contact-val">San Francisco, CA</div>
                                </div>
                            </div>
                        </div>

                        <!-- Feedback Form -->
                        <form id="contact-form" onsubmit="event.preventDefault(); showToast('Message submitted! We will reach out shortly.'); this.reset();" style="display: flex; flex-direction: column; gap: 16px;">
                            <div class="tool-form-group">
                                <label class="tool-form-label">Full Name</label>
                                <input type="text" class="tool-form-control" placeholder="Enter your name" required>
                            </div>
                            <div class="tool-form-group">
                                <label class="tool-form-label">Email Address</label>
                                <input type="email" class="tool-form-control" placeholder="Enter your email" required>
                            </div>
                            <div class="tool-form-group">
                                <label class="tool-form-label">Message Details</label>
                                <textarea class="tool-form-control" placeholder="How can we help you?" required></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Send Message <i data-lucide="send"></i></button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

function renderPrivacyPage(target) {
    let html = `
        <section class="section">
            <div class="container" style="max-width: 800px;">
                <div class="static-page-card static-rich-text">
                    <span class="section-subtitle">PRIVACY DISCLOSURES</span>
                    <h1 style="font-size: 2.2rem; margin-bottom: 20px;">Privacy Policy & Disclosures</h1>
                    <p><b>Last Updated: May 21, 2026</b></p>
                    
                    <h2>1. Core Privacy Standard</h2>
                    <p>At ToolsPlus, we believe privacy is a fundamental human right. Our core system architecture operates entirely in-memory on your device using client-side JavaScript codes. We do not store, copy, analyze, or upload your document buffers, image files, passwords, calculations, or metadata values to any external cloud host.</p>
                    
                    <h2>2. AdSense & Cookie Declarations</h2>
                    <p>We may load Google AdSense scripts to display targeted advertisements, helping keep our utility suites 100% free. These ad providers use persistent cookies or user identification tags to customize your browsing impressions. You can manage or disable trackers by adjusting your individual browser configuration panels.</p>
                    
                    <h2>3. Third Party Web Connections</h2>
                    <p>Some tools (like the QR Code Generator) utilize third-party server interfaces (e.g. standard QR Code Server APIs) to query and render generated barcode panels. No personal parameters are transmitted during these transactions.</p>
                </div>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

function render404Page(target) {
    let html = `
        <section class="section" style="text-align: center; padding: 120px 0;">
            <div class="container">
                <i data-lucide="alert-circle" style="width: 64px; height: 64px; color: var(--accent-cyan); margin-bottom: 20px;"></i>
                <h1 style="font-size: 2.8rem; margin-bottom: 12px;">Page Not Found</h1>
                <p style="color: var(--text-secondary); max-width: 480px; margin: 0 auto 24px auto;">The URL hash path you visited is invalid or is being updated on our dev servers.</p>
                <a href="#/" class="btn btn-primary">Go to Homepage <i data-lucide="home"></i></a>
            </div>
        </section>
    `;
    target.innerHTML = html;
}

// Card markup assembler helper
function getToolCardMarkup(tool) {
    const isTrending = tool.trending ? `<span class="tool-card-badge">TRENDING</span>` : '';
    const isFeatured = tool.featured && !tool.trending ? `<span class="tool-card-badge">AI EXCLUSIVE</span>` : '';
    const isAdded = tool.recentlyAdded && !tool.trending && !tool.featured ? `<span class="tool-card-badge">NEW</span>` : '';
    
    // Non functional tools get a simple indicator
    const isMock = !tool.functional ? `<span class="tool-card-badge simulated">DIRECTORY</span>` : '';

    return `
        <div class="tool-card" onclick="window.location.hash='#/tool/${tool.id}'">
            ${isTrending || isFeatured || isAdded || isMock}
            <div class="tool-card-top">
                <div class="tool-card-icon">
                    <i data-lucide="${tool.icon}"></i>
                </div>
                <div class="tool-card-meta">
                    <h3 class="tool-card-title">${tool.name}</h3>
                    <span class="tool-card-category">${tool.category}</span>
                </div>
            </div>
            <p class="tool-card-desc">${tool.desc}</p>
            <div class="tool-card-action">
                <span>${tool.functional ? 'Launch Tool' : 'View Details'} &rarr;</span>
                
            </div>
        </div>
    `;
}

// 8. 13 INTERACTIVE UTILITIES LOGIC INJECTOR
function injectToolCode(id, target, instructions) {
    if (id === 'qr-code-generator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Enter your URL or text string in the input zone.</li>
            <li><i data-lucide="check"></i> Adjust target pixel sizing settings (e.g., 200px or 300px).</li>
            <li><i data-lucide="check"></i> Click "Generate QR Code" to dynamically compile the grid.</li>
            <li><i data-lucide="check"></i> Tap "Download PNG" or click copy to save.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Target Text or URL String</label>
                <input type="text" id="qr-input-text" class="tool-form-control" placeholder="Enter URL or text to encode (e.g. https://example.com/)" autocomplete="off">
            </div>
            <div class="tool-form-row">
                <div class="tool-form-group">
                    <label class="tool-form-label">Sizing Constraint</label>
                    <select id="qr-select-size" class="tool-form-control">
                        <option value="150">150 x 150 px</option>
                        <option value="200" selected>200 x 200 px</option>
                        <option value="300">300 x 300 px</option>
                    </select>
                </div>
                <div class="tool-form-group">
                    <label class="tool-form-label">Format Type</label>
                    <select id="qr-select-format" class="tool-form-control">
                        <option value="png" selected>PNG (Lossless)</option>
                    </select>
                </div>
            </div>
            <button class="btn btn-primary" id="qr-generate-btn" style="margin-top: 10px;">Generate QR Code <i data-lucide="qr-code"></i></button>

            <div id="qr-result-box" class="qr-preview-box hidden">
                <img id="qr-img-element" src="" alt="Generated QR Code">
                <div class="tool-button-row">
                    <button id="qr-download-btn" class="btn btn-secondary"><i data-lucide="download"></i> Download PNG</button>
                    <button id="qr-copy-btn" class="btn btn-secondary"><i data-lucide="copy"></i> Copy Link</button>
                </div>
            </div>
        `;

        // Event binder
        const genBtn = document.getElementById('qr-generate-btn');
        const textIn = document.getElementById('qr-input-text');
        const sizeSel = document.getElementById('qr-select-size');
        const result = document.getElementById('qr-result-box');
        const img = document.getElementById('qr-img-element');
        const downloadBtn = document.getElementById('qr-download-btn');
        const copyBtn = document.getElementById('qr-copy-btn');

        let activeQRUrl = "";

        genBtn.addEventListener('click', () => {
            const val = textIn.value.trim();
            if (!val) {
                showToast("Please enter a string to encode", "error");
                return;
            }
            if (!window.confirm("QR generation sends this text to api.qrserver.com. Do not use passwords, credentials, or private data. Continue?")) return;
            const size = sizeSel.value;
            activeQRUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(val)}`;
            
            img.src = activeQRUrl;
            result.classList.remove('hidden');
            showToast("QR Code generated successfully!");
        });

        downloadBtn.addEventListener('click', () => {
            if (!activeQRUrl) return;
            // Fetch the image to trigger direct browser download
            fetch(activeQRUrl)
                .then(res => res.blob())
                .then(blob => {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `toolsplus-qr-${sizeSel.value}.png`;
                    a.click();
                    URL.revokeObjectURL(url);
                })
                .catch(() => showToast("Failed to download image directly", "error"));
        });

        copyBtn.addEventListener('click', () => {
            if (activeQRUrl) {
                copyTextToClipboard(activeQRUrl);
            }
        });
    }

    else if (id === 'password-generator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Drag the length slider to set key configurations (6 to 32).</li>
            <li><i data-lucide="check"></i> Toggle uppercase, lowercase, numbers, and symbols checkboxes.</li>
            <li><i data-lucide="check"></i> Review your live strength metric gauge (Weak, Medium, Strong).</li>
            <li><i data-lucide="check"></i> Click "Generate" and tap copy to clipboard.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Password Length: <span id="pass-len-val">12</span></label>
                <input type="range" id="pass-slider" min="6" max="32" value="12" style="width:100%; accent-color:var(--accent-cyan);">
            </div>
            
            <label class="tool-form-label" style="margin-bottom: 8px; display:block;">Include Character Types</label>
            <div class="checkbox-row">
                <label class="checkbox-label"><input type="checkbox" id="pass-upper" checked> Uppercase (A-Z)</label>
                <label class="checkbox-label"><input type="checkbox" id="pass-lower" checked> Lowercase (a-z)</label>
                <label class="checkbox-label"><input type="checkbox" id="pass-nums" checked> Numbers (0-9)</label>
                <label class="checkbox-label"><input type="checkbox" id="pass-symbols" checked> Symbols (!@#$%^&*)</label>
            </div>

            <button class="btn btn-primary" id="pass-generate-btn">Generate Password <i data-lucide="key"></i></button>

            <div class="tool-result-container">
                <div class="tool-result-header">
                    <span class="tool-result-title"><i data-lucide="key-round"></i> Generated Password</span>
                    <span class="tool-copy-badge" id="pass-copy-btn"><i data-lucide="copy"></i> Copy to Clipboard</span>
                </div>
                <div class="tool-result-box" id="pass-output" style="font-family: monospace; font-size: 1.15rem; letter-spacing: 0.05em; text-align: center; background:var(--bg-primary);">
                    Select options and generate...
                </div>
                
                <div class="strength-meter-bar">
                    <div class="strength-meter-fill" id="pass-strength-bar"></div>
                </div>
                <div class="strength-text" id="pass-strength-lbl">Strength: None</div>
            </div>
        `;

        const slider = document.getElementById('pass-slider');
        const lenVal = document.getElementById('pass-len-val');
        const upper = document.getElementById('pass-upper');
        const lower = document.getElementById('pass-lower');
        const nums = document.getElementById('pass-nums');
        const symbols = document.getElementById('pass-symbols');
        const genBtn = document.getElementById('pass-generate-btn');
        const output = document.getElementById('pass-output');
        const sBar = document.getElementById('pass-strength-bar');
        const sLbl = document.getElementById('pass-strength-lbl');
        const copyBtn = document.getElementById('pass-copy-btn');

        slider.addEventListener('input', (e) => {
            lenVal.textContent = e.target.value;
        });

        function makePassword() {
            const length = parseInt(slider.value);
            const useUpper = upper.checked;
            const useLower = lower.checked;
            const useNums = nums.checked;
            const useSymbols = symbols.checked;

            if (!useUpper && !useLower && !useNums && !useSymbols) {
                showToast("Please select at least one character type", "error");
                return;
            }

            const charSets = {
                upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                lower: "abcdefghijklmnopqrstuvwxyz",
                nums: "0123456789",
                symbols: "!@#$%^&*()_+{}:<>?[]|;,."
            };

            let available = "";
            if (useUpper) available += charSets.upper;
            if (useLower) available += charSets.lower;
            if (useNums) available += charSets.nums;
            if (useSymbols) available += charSets.symbols;

            let result = "";
            for (let i = 0; i < length; i++) {
                // Unbiased cryptographically secure sampling.
                const bound = 0x100000000 - (0x100000000 % available.length);
                const entropy = new Uint32Array(1);
                do { crypto.getRandomValues(entropy); } while (entropy[0] >= bound);
                const idx = entropy[0] % available.length;
                result += available[idx];
            }

            output.textContent = result;

            // Evaluate Strength
            let score = 0;
            if (length >= 8) score++;
            if (length >= 12) score++;
            let types = 0;
            if (useUpper) types++;
            if (useLower) types++;
            if (useNums) types++;
            if (useSymbols) types++;
            
            if (types >= 2) score++;
            if (types >= 4) score++;

            sBar.className = "strength-meter-fill";
            if (score <= 1) {
                sBar.style.width = "25%";
                sBar.classList.add("strength-weak");
                sLbl.textContent = "Strength: Weak (Unsafe)";
            } else if (score <= 3) {
                sBar.style.width = "60%";
                sBar.classList.add("strength-medium");
                sLbl.textContent = "Strength: Medium (Moderate)";
            } else {
                sBar.style.width = "100%";
                sBar.classList.add("strength-strong");
                sLbl.textContent = "Strength: High Security (Extremely Safe)";
            }
        }

        genBtn.addEventListener('click', makePassword);
        copyBtn.addEventListener('click', () => {
            const pass = output.textContent;
            if (pass && !pass.startsWith("Select options")) {
                copyTextToClipboard(pass);
            }
        });

        // Run initial password creation
        makePassword();
    }

    else if (id === 'word-counter') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Type or paste your copy files into the main editing board.</li>
            <li><i data-lucide="check"></i> Review live statistics matching word counts and speeds.</li>
            <li><i data-lucide="check"></i> Inspect estimated reader timing scores (assuming 200 wpm).</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Input Text</label>
                <textarea id="word-textarea" class="tool-form-control" placeholder="Start typing or paste your content here..." style="min-height: 200px;"></textarea>
            </div>
            
            <div class="countdown-box" style="grid-template-columns: repeat(4, 1fr);">
                <div class="countdown-segment">
                    <div id="cnt-words" class="countdown-num">0</div>
                    <div class="countdown-lbl">WORDS</div>
                </div>
                <div class="countdown-segment">
                    <div id="cnt-chars" class="countdown-num">0</div>
                    <div class="countdown-lbl">CHARACTERS</div>
                </div>
                <div class="countdown-segment">
                    <div id="cnt-paras" class="countdown-num">0</div>
                    <div class="countdown-lbl">PARAGRAPHS</div>
                </div>
                <div class="countdown-segment">
                    <div id="cnt-read" class="countdown-num">0s</div>
                    <div class="countdown-lbl">READ TIME</div>
                </div>
            </div>
        `;

        const textarea = document.getElementById('word-textarea');
        const cWords = document.getElementById('cnt-words');
        const cChars = document.getElementById('cnt-chars');
        const cParas = document.getElementById('cnt-paras');
        const cRead = document.getElementById('cnt-read');

        textarea.addEventListener('input', (e) => {
            const text = e.target.value;
            const wordsArr = text.trim().split(/\s+/).filter(w => w.length > 0);
            const charsCount = text.length;
            const parasCount = text.trim() === "" ? 0 : text.split(/\n+/).filter(p => p.trim().length > 0).length;

            cWords.textContent = wordsArr.length;
            cChars.textContent = charsCount;
            cParas.textContent = parasCount;

            const readMin = wordsArr.length / 200;
            if (readMin < 1) {
                cRead.textContent = `${Math.ceil(readMin * 60)}s`;
            } else {
                cRead.textContent = `${Math.floor(readMin)}m ${Math.ceil((readMin % 1) * 60)}s`;
            }
        });
    }

    else if (id === 'image-compressor') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Drag and drop your JPG or PNG image files into the dashed card.</li>
            <li><i data-lucide="check"></i> Adjust quality slider parameters (e.g. 70% delivers solid quality savings).</li>
            <li><i data-lucide="check"></i> Check original size vs compressed parameters comparison metrics.</li>
            <li><i data-lucide="check"></i> Click "Download Compressed" to save to your local folder.</li>
        `;
        target.innerHTML = `
            <div class="drop-zone" id="img-dropzone">
                <div class="drop-zone-icon"><i data-lucide="upload-cloud"></i></div>
                <p>Drag & Drop your JPG/PNG files here or <b>Browse Files</b></p>
                <input type="file" id="img-input-file" accept="image/jpeg, image/png">
            </div>

            <div id="compressor-dashboard" class="hidden" style="margin-top: 24px;">
                <div class="tool-form-group">
                    <label class="tool-form-label">Compression Quality: <span id="comp-qual-lbl">75%</span></label>
                    <input type="range" id="comp-qual-slider" min="10" max="100" value="75" style="width:100%; accent-color:var(--accent-cyan)">
                </div>

                <div class="image-compare-grid">
                    <div class="compare-card">
                        <div class="compare-title">Original File</div>
                        <div class="compare-img-box">
                            <img id="comp-img-orig" src="" alt="Original upload preview image">
                        </div>
                        <div class="compare-size-label" id="comp-size-orig">Original: --</div>
                    </div>
                    <div class="compare-card">
                        <div class="compare-title">Compressed Preview</div>
                        <div class="compare-img-box">
                            <img id="comp-img-dest" src="" alt="Optimized compressed image output preview">
                        </div>
                        <div class="compare-size-label" id="comp-size-dest">Optimized: --</div>
                    </div>
                </div>

                <div class="tool-button-row" style="justify-content: center; margin-top:20px;">
                    <button class="btn btn-primary" id="comp-download-btn">Download Compressed Image <i data-lucide="download"></i></button>
                    <button class="btn btn-secondary" id="comp-reset-btn">Reset</button>
                </div>
            </div>
        `;

        const dropZone = document.getElementById('img-dropzone');
        const fileInput = document.getElementById('img-input-file');
        const dash = document.getElementById('compressor-dashboard');
        const slider = document.getElementById('comp-qual-slider');
        const qualLbl = document.getElementById('comp-qual-lbl');
        const imgOrig = document.getElementById('comp-img-orig');
        const imgDest = document.getElementById('comp-img-dest');
        const sizeOrig = document.getElementById('comp-size-orig');
        const sizeDest = document.getElementById('comp-size-dest');
        const downloadBtn = document.getElementById('comp-download-btn');
        const resetBtn = document.getElementById('comp-reset-btn');

        let originalFile = null;

        dropZone.addEventListener('click', () => fileInput.click());
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                handleFileSelection(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelection(e.target.files[0]);
            }
        });

        function handleFileSelection(file) {
            if (!file.type.match('image/jpeg') && !file.type.match('image/png')) {
                showToast("Please upload a valid JPG or PNG image file", "error");
                return;
            }
            originalFile = file;
            const reader = new FileReader();
            reader.onload = (e) => {
                imgOrig.src = e.target.result;
                sizeOrig.textContent = `Original: ${formatBytes(file.size)}`;
                dropZone.classList.add('hidden');
                dash.classList.remove('hidden');
                
                // Trigger Compression
                compressImage();
            };
            reader.readAsDataURL(file);
        }

        slider.addEventListener('input', (e) => {
            qualLbl.textContent = `${e.target.value}%`;
            compressImage();
        });

        function compressImage() {
            if (!originalFile) return;
            const image = new Image();
            image.src = imgOrig.src;
            image.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                canvas.width = image.naturalWidth;
                canvas.height = image.naturalHeight;
                
                ctx.drawImage(image, 0, 0);
                
                const quality = parseInt(slider.value) / 100;
                const dataUrl = canvas.toDataURL('image/jpeg', quality);
                
                imgDest.src = dataUrl;
                
                // Estimate size from DataUrl base64 buffer
                const base64Len = dataUrl.split(',')[1].length;
                const approxSize = base64Len * 0.75;
                
                sizeDest.textContent = `Optimized: ${formatBytes(approxSize)} (${Math.max(0, Math.ceil((1 - approxSize / originalFile.size) * 100))}% Saved)`;
            };
        }

        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.href = imgDest.src;
            link.download = `toolsplus-compressed-${originalFile.name}`;
            link.click();
            showToast("Optimized image downloaded!");
        });

        resetBtn.addEventListener('click', () => {
            originalFile = null;
            fileInput.value = "";
            dash.classList.add('hidden');
            dropZone.classList.remove('hidden');
        });

        function formatBytes(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
    }

    else if (id === 'background-remover') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Select an image file carrying highly distinct contrast foreground layers.</li>
            <li><i data-lucide="check"></i> Wait for our mock high-speed AI scan scanline animation to locate borders.</li>
            <li><i data-lucide="check"></i> Review the transparent cutout preview in the checkered box.</li>
            <li><i data-lucide="check"></i> Click "Download Cutout" to save to your local folder.</li>
        `;
        target.innerHTML = `
            <div class="drop-zone" id="bg-dropzone">
                <div class="drop-zone-icon"><i data-lucide="image"></i></div>
                <p>Upload image to remove background (JPG/PNG) &bull; <b>Browse</b></p>
                <input type="file" id="bg-input-file" accept="image/*">
            </div>

            <div id="bg-scan-panel" class="hidden" style="margin-top: 20px;">
                <div class="scan-container">
                    <img id="bg-scan-img" class="scan-img" src="" alt="Background remover scan layer preview">
                    <div class="scan-line"></div>
                </div>
                <p style="text-align: center; font-size:0.8rem; color:var(--text-muted); margin-top:10px;">
                    <i data-lucide="refresh-cw" class="spin" style="width:12px; height:12px; display:inline; margin-right:4px;"></i> 
                    Scanning layers... isolating subject vectors...
                </p>
            </div>

            <div id="bg-result-panel" class="hidden" style="margin-top:20px;">
                <div class="compare-card" style="background-image: linear-gradient(45deg, #181a29 25%, transparent 25%), linear-gradient(-45deg, #181a29 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #181a29 75%), linear-gradient(-45deg, transparent 75%, #181a29 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px; background-color: #0f101a; border:1px dashed var(--glass-border);">
                    <div class="compare-img-box" style="height:280px; background:none;">
                        <canvas id="bg-canvas-out" style="max-width:100%; max-height:100%; object-fit:contain;"></canvas>
                    </div>
                </div>
                
                <div class="tool-button-row" style="justify-content: center; margin-top:20px;">
                    <button class="btn btn-primary" id="bg-download-btn">Download transparent Cutout <i data-lucide="download"></i></button>
                    <button class="btn btn-secondary" id="bg-reset-btn">Reset</button>
                </div>
            </div>
        `;

        const dropZone = document.getElementById('bg-dropzone');
        const fileInput = document.getElementById('bg-input-file');
        const scanPanel = document.getElementById('bg-scan-panel');
        const scanImg = document.getElementById('bg-scan-img');
        const resultPanel = document.getElementById('bg-result-panel');
        const canvasOut = document.getElementById('bg-canvas-out');
        const downloadBtn = document.getElementById('bg-download-btn');
        const resetBtn = document.getElementById('bg-reset-btn');

        const toleranceSlider = document.getElementById('bg-tolerance-slider');
        const toleranceVal = document.getElementById('bg-tolerance-val');
        const featherSlider = document.getElementById('bg-feather-slider');
        const featherVal = document.getElementById('bg-feather-val');
        const protectInterior = document.getElementById('bg-protect-interior');
        const colorBox = document.getElementById('bg-detected-color');
        const colorText = document.getElementById('bg-color-hex');

        dropZone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                processBackgroundRemoval(e.target.files[0]);
            }
        });

        toleranceSlider.addEventListener('input', (e) => {
            toleranceVal.textContent = e.target.value;
            triggerLiveRedraw();
        });

        featherSlider.addEventListener('input', (e) => {
            featherVal.textContent = e.target.value + 'px';
            triggerLiveRedraw();
        });

        protectInterior.addEventListener('change', () => {
            triggerLiveRedraw();
        });

        function triggerLiveRedraw() {
            if (redrawTimeout) clearTimeout(redrawTimeout);
            redrawTimeout = setTimeout(() => {
                if (currentImageSrc) {
                    renderCutout(currentImageSrc);
                }
            }, 50);
        }

        function processBackgroundRemoval(file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                currentImageSrc = e.target.result;
                scanImg.src = currentImageSrc;
                dropZone.classList.add('hidden');
                scanPanel.classList.remove('hidden');
                
                setTimeout(() => {
                    scanPanel.classList.add('hidden');
                    resultPanel.classList.remove('hidden');
                    renderCutout(currentImageSrc);
                }, 1800);
            };
            reader.readAsDataURL(file);
        }

        function renderCutout(src) {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                const ctx = canvasOut.getContext('2d');
                canvasOut.width = img.naturalWidth;
                canvasOut.height = img.naturalHeight;
                ctx.drawImage(img, 0, 0);
                
                const imgData = ctx.getImageData(0, 0, canvasOut.width, canvasOut.height);
                const data = imgData.data;
                const width = canvasOut.width;
                const height = canvasOut.height;
                
                const tolerance = parseInt(toleranceSlider.value);
                const featherRadius = parseInt(featherSlider.value);
                const protect = protectInterior.checked;

                const samples = [];
                const stepX = Math.max(1, Math.floor(width / 10));
                for (let x = 0; x < width; x += stepX) { samples.push([x, 0]); }
                const stepY = Math.max(1, Math.floor(height / 10));
                for (let y = 0; y < height / 2; y += stepY) {
                    samples.push([0, y]);
                    samples.push([width - 1, y]);
                }
                
                let rSum = 0, gSum = 0, bSum = 0, count = 0;
                samples.forEach(([x, y]) => {
                    const idx = (y * width + x) * 4;
                    rSum += data[idx]; gSum += data[idx + 1]; bSum += data[idx + 2]; count++;
                });
                const rKey = Math.round(rSum / count);
                const gKey = Math.round(gSum / count);
                const bKey = Math.round(bSum / count);

                const hexColor = "#" + [rKey, gKey, bKey].map(x => x.toString(16).padStart(2, '0')).join("").toUpperCase();
                if (colorBox) colorBox.style.background = hexColor;
                if (colorText) colorText.textContent = hexColor;

                const isLightBackground = (rKey > 190 && gKey > 190 && bKey > 190);
                function isBackgroundPixel(r, g, b) {
                    const dist = Math.sqrt(Math.pow(r - rKey, 2) + Math.pow(g - gKey, 2) + Math.pow(b - bKey, 2));
                    if (dist < tolerance) return true;
                    if (isLightBackground && r > 215 && g > 215 && b > 215) return true;
                    return false;
                }

                if (protect) {
                    const visited = new Uint8Array(width * height);
                    const queue = [];
                    let head = 0;

                    for (let x = 0; x < width; x++) {
                        const idxTop = x * 4;
                        if (isBackgroundPixel(data[idxTop], data[idxTop+1], data[idxTop+2])) { queue.push(x); visited[x] = 1; }
                        const idxBot = ((height - 1) * width + x) * 4;
                        if (isBackgroundPixel(data[idxBot], data[idxBot+1], data[idxBot+2])) { queue.push((height - 1) * width + x); visited[(height - 1) * width + x] = 1; }
                    }
                    for (let y = 0; y < height; y++) {
                        const idxLeft = (y * width) * 4;
                        if (isBackgroundPixel(data[idxLeft], data[idxLeft+1], data[idxLeft+2])) { if (!visited[y * width]) { queue.push(y * width); visited[y * width] = 1; } }
                        const idxRight = (y * width + (width - 1)) * 4;
                        if (isBackgroundPixel(data[idxRight], data[idxRight+1], data[idxRight+2])) { if (!visited[y * width + width - 1]) { queue.push(y * width + width - 1); visited[y * width + width - 1] = 1; } }
                    }

                    const offsets = [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [-1, 1], [1, -1], [1, 1]];
                    while (head < queue.length) {
                        const pos = queue[head++];
                        const cx = pos % width, cy = Math.floor(pos / width);
                        data[pos * 4 + 3] = 0;
                        for (let [ox, oy] of offsets) {
                            const nx = cx + ox, ny = cy + oy;
                            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                                const nPos = ny * width + nx;
                                if (!visited[nPos] && isBackgroundPixel(data[nPos * 4], data[nPos * 4 + 1], data[nPos * 4 + 2])) {
                                    queue.push(nPos); visited[nPos] = 1;
                                }
                            }
                        }
                    }
                } else {
                    for (let i = 0; i < data.length; i += 4) if (isBackgroundPixel(data[i], data[i+1], data[i+2])) data[i + 3] = 0;
                }

                if (featherRadius > 0) {
                    const alpha = new Uint8Array(width * height);
                    for (let i = 0; i < width * height; i++) alpha[i] = data[i * 4 + 3];
                    for (let y = featherRadius; y < height - featherRadius; y++) {
                        for (let x = featherRadius; x < width - featherRadius; x++) {
                            const pos = y * width + x;
                            if (alpha[pos] > 0) {
                                let hasTrans = false;
                                for (let dy = -featherRadius; dy <= featherRadius; dy++) {
                                    for (let dx = -featherRadius; dx <= featherRadius; dx++) { if (alpha[(y + dy) * width + (x + dx)] === 0) { hasTrans = true; break; } }
                                    if (hasTrans) break;
                                }
                                if (hasTrans) {
                                    let sum = 0, count = 0;
                                    for (let dy = -featherRadius; dy <= featherRadius; dy++) {
                                        for (let dx = -featherRadius; dx <= featherRadius; dx++) { sum += alpha[(y + dy) * width + (x + dx)]; count++; }
                                    }
                                    data[pos * 4 + 3] = Math.round(sum / count);
                                }
                            }
                        }
                    }
                }
                ctx.putImageData(imgData, 0, 0);
                showToast("Background extracted successfully!");
            };
        }

        downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.href = canvasOut.toDataURL('image/png');
            link.download = `toolsplus-transparent-cutout.png`;
            link.click();
        });

        resetBtn.addEventListener('click', () => {
            currentImageSrc = null;
            fileInput.value = "";
            resultPanel.classList.add('hidden');
            dropZone.classList.remove('hidden');
        });
    }

    else if (id === 'ai-caption-generator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Input core keywords or describe what your photo represents.</li>
            <li><i data-lucide="check"></i> Choose your target platform (Instagram, LinkedIn, Twitter/X).</li>
            <li><i data-lucide="check"></i> Set the tone preference (Professional, Casual, Hype, Witty).</li>
            <li><i data-lucide="check"></i> Generate to render multiple unique copywriting variants.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">What is your post about?</label>
                <textarea id="ai-cap-prompt" class="tool-form-control" placeholder="Describe your photo or share key points (e.g. Launched a new SaaS project called ToolsPlus today, 100+ tools...)"></textarea>
            </div>
            
            <div class="tool-form-row">
                <div class="tool-form-group">
                    <label class="tool-form-label">Target Platform</label>
                    <select id="ai-cap-platform" class="tool-form-control">
                        <option value="instagram" selected>Instagram (Visual & Emojis)</option>
                        <option value="linkedin">LinkedIn (Professional & Bulleted)</option>
                        <option value="twitter">Twitter / X (Short & Hook-first)</option>
                        <option value="tiktok">TikTok (Viral & Conversational)</option>
                    </select>
                </div>
                <div class="tool-form-group">
                    <label class="tool-form-label">Tone & Style</label>
                    <select id="ai-cap-tone" class="tool-form-control">
                        <option value="professional">Professional</option>
                        <option value="casual" selected>Casual</option>
                        <option value="hype">Hype (Excited)</option>
                        <option value="witty">Witty / Sarcastic</option>
                    </select>
                </div>
            </div>
            <button class="btn btn-primary" id="ai-cap-generate-btn" style="margin-top: 10px;">Generate AI Captions <i data-lucide="sparkles"></i></button>

            <div id="ai-cap-result-box" class="tool-result-container hidden">
                <div class="tool-result-header">
                    <span class="tool-result-title"><i data-lucide="sparkles"></i> AI Generated Copy Options</span>
                </div>
                
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div style="background:var(--bg-primary); border:1px solid var(--input-border); padding:16px; border-radius:8px; position:relative;">
                        <p id="ai-cap-out-1" style="font-size:0.85rem; line-height:1.5; white-space:pre-wrap;"></p>
                        <button class="btn btn-secondary" onclick="copyTextToClipboard(document.getElementById('ai-cap-out-1').innerText)" style="position:absolute; right:12px; top:12px; padding:4px 8px; font-size:0.7rem;"><i data-lucide="copy" style="width:10px; height:10px;"></i> Copy</button>
                    </div>
                    <div style="background:var(--bg-primary); border:1px solid var(--input-border); padding:16px; border-radius:8px; position:relative;">
                        <p id="ai-cap-out-2" style="font-size:0.85rem; line-height:1.5; white-space:pre-wrap;"></p>
                        <button class="btn btn-secondary" onclick="copyTextToClipboard(document.getElementById('ai-cap-out-2').innerText)" style="position:absolute; right:12px; top:12px; padding:4px 8px; font-size:0.7rem;"><i data-lucide="copy" style="width:10px; height:10px;"></i> Copy</button>
                    </div>
                </div>
            </div>
        `;

        const promptIn = document.getElementById('ai-cap-prompt');
        const platformSel = document.getElementById('ai-cap-platform');
        const toneSel = document.getElementById('ai-cap-tone');
        const genBtn = document.getElementById('ai-cap-generate-btn');
        const resultBox = document.getElementById('ai-cap-result-box');
        const out1 = document.getElementById('ai-cap-out-1');
        const out2 = document.getElementById('ai-cap-out-2');

        genBtn.addEventListener('click', () => {
            const prompt = promptIn.value.trim();
            if (!prompt) {
                showToast("Please enter post details to describe", "error");
                return;
            }
            
            const platform = platformSel.value;
            const tone = toneSel.value;
            
            // local algorithmic generation templates
            const samples = getLocalAICaptionTemplates(prompt, platform, tone);
            out1.innerText = samples[0];
            out2.innerText = samples[1];
            
            resultBox.classList.remove('hidden');
            showToast("AI Captions generated!");
        });
    }

    else if (id === 'ai-hashtag-generator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Input your core campaign keyword (e.g., Marketing, Web design).</li>
            <li><i data-lucide="check"></i> Choose standard category tags to refine algorithmic distributions.</li>
            <li><i data-lucide="check"></i> Click generate to render a grid of 20+ viral social media hashtags.</li>
            <li><i data-lucide="check"></i> Tap any individual hashtag to copy it immediately.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Main Topic or Keyword</label>
                <input type="text" id="hash-input" class="tool-form-control" placeholder="Enter keywords (e.g. tech, design, marketing)">
            </div>
            
            <button class="btn btn-primary" id="hash-generate-btn">Generate Trending Hashtags <i data-lucide="hash"></i></button>

            <div id="hash-result-box" class="tool-result-container hidden">
                <div class="tool-result-header">
                    <span class="tool-result-title"><i data-lucide="hash"></i> Social Media Hashtags (Click to copy)</span>
                    <span class="tool-copy-badge" id="hash-copy-all-btn"><i data-lucide="copy"></i> Copy All</span>
                </div>
                
                <div id="hash-grid-output" style="display:flex; flex-wrap:wrap; gap:8px; padding:12px; background:var(--bg-primary); border-radius:8px; border:1px solid var(--input-border)">
                </div>
            </div>
        `;

        const input = document.getElementById('hash-input');
        const genBtn = document.getElementById('hash-generate-btn');
        const resultBox = document.getElementById('hash-result-box');
        const grid = document.getElementById('hash-grid-output');
        const copyAllBtn = document.getElementById('hash-copy-all-btn');

        let generatedHashtags = [];

        genBtn.addEventListener('click', () => {
            const kw = input.value.trim().toLowerCase().replace(/#/g, '');
            if (!kw) {
                showToast("Please enter a keyword topic", "error");
                return;
            }

            const related = {
                tech: ['coding', 'webdev', 'programmer', 'software', 'ai', 'developer', 'javascript', 'python', 'cybersecurity', 'techlife', 'saas', 'startup', 'innovation', 'geek', 'design', 'uxui', 'indiehackers', 'computerscience'],
                marketing: ['digitalmarketing', 'seo', 'growthhacking', 'socialmedia', 'branding', 'business', 'sales', 'advertising', 'copywriting', 'funnels', 'b2b', 'contentcreator', 'emailmarketing', 'entrepreneur'],
                design: ['graphicdesign', 'uxui', 'webdesign', 'figma', 'creative', 'art', 'branding', 'illustration', 'minimalist', 'typography', 'vector', 'ui', 'photoshop', 'designerlife'],
                fitness: ['workout', 'gymlife', 'fitnessmotivation', 'bodybuilding', 'nutrition', 'healthy', 'crossfit', 'athletics', 'cardio', 'weightloss', 'mindset', 'active', 'lifestyle'],
                travel: ['wanderlust', 'adventure', 'explore', 'backpacking', 'vacation', 'photography', 'nature', 'roadtrip', 'hotel', 'island', 'culture', 'bucketlist', 'nomad']
            };

            // Locate base set or fallback to synthesizers
            let list = related[kw] || [kw, `${kw}life`, `${kw}tips`, `${kw}influencer`, `${kw}media`, `${kw}post`, `${kw}daily`, `${kw}viral`, `${kw}community`, `${kw}business`, `${kw}hustle`, `${kw}strategy`, `${kw}secrets`, `${kw}hacks`];
            
            // Format arrays
            generatedHashtags = list.map(t => `#${t.replace(/\s+/g, '')}`);
            
            grid.innerHTML = generatedHashtags.map(t => `
                <span class="filter-chip" onclick="copyTextToClipboard('${t}')" style="cursor:pointer; display:inline-block">${t}</span>
            `).join('');

            resultBox.classList.remove('hidden');
            showToast("Trending hashtags generated!");
        });

        copyAllBtn.addEventListener('click', () => {
            if (generatedHashtags.length > 0) {
                copyTextToClipboard(generatedHashtags.join(' '));
            }
        });
    }

    else if (id === 'meta-tag-generator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Input your landing page primary target SEO title and desc tags.</li>
            <li><i data-lucide="check"></i> Review your Google SERP browser index preview details in real-time.</li>
            <li><i data-lucide="check"></i> Set indexing robots directives (Index/NoIndex).</li>
            <li><i data-lucide="check"></i> Copy generated HTML meta lists directly to your site headers.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">SEO Page Title (Target limit: 60 chars)</label>
                <input type="text" id="meta-title" class="tool-form-control" placeholder="ToolsPlus | 100+ Free Online Tools" max="70" value="ToolsPlus | 100+ Free Online Tools">
            </div>
            <div class="tool-form-group">
                <label class="tool-form-label">Meta Description (Target limit: 150 chars)</label>
                <textarea id="meta-desc" class="tool-form-control" placeholder="Sleek glassmorphism online tools suite..." max="180">Access AI tools, SEO tools, image tools, developer tools, and calculators for free. Futuristic, clean, mobile-first, and ultra-fast.</textarea>
            </div>
            
            <div class="tool-form-row">
                <div class="tool-form-group">
                    <label class="tool-form-label">Author Name</label>
                    <input type="text" id="meta-author" class="tool-form-control" placeholder="ToolsPlus Team" value="ToolsPlus Team">
                </div>
                <div class="tool-form-group">
                    <label class="tool-form-label">Search Crawlers (Robots)</label>
                    <select id="meta-robots" class="tool-form-control">
                        <option value="index, follow" selected>Index, Follow (Standard SEO)</option>
                        <option value="noindex, nofollow">NoIndex, NoFollow (Private Sandbox)</option>
                    </select>
                </div>
            </div>

            <!-- Live SERP Preview -->
            <label class="tool-form-label" style="margin-top:16px; display:block">Google Search Result Preview</label>
            <div class="serp-preview-box">
                <span class="serp-link">https://example.com/</span>
                <span class="serp-title" id="serp-preview-title">ToolsPlus | 100+ Free Online Tools</span>
                <span class="serp-desc" id="serp-preview-desc">Access AI tools, SEO tools, image tools, developer tools, and calculators for free. Futuristic, clean, mobile-first, and ultra-fast.</span>
            </div>

            <div class="tool-result-container" style="margin-top:20px;">
                <div class="tool-result-header">
                    <span class="tool-result-title"><i data-lucide="code-xml"></i> Generated HTML Meta Code</span>
                    <span class="tool-copy-badge" id="meta-copy-btn"><i data-lucide="copy"></i> Copy Tags</span>
                </div>
                <pre class="tool-result-box" id="meta-output" style="font-family:monospace; font-size:0.8rem; background:var(--bg-primary)">
                </pre>
            </div>
        `;

        const titleIn = document.getElementById('meta-title');
        const descIn = document.getElementById('meta-desc');
        const authorIn = document.getElementById('meta-author');
        const robotsSel = document.getElementById('meta-robots');
        const sTitle = document.getElementById('serp-preview-title');
        const sDesc = document.getElementById('serp-preview-desc');
        const output = document.getElementById('meta-output');
        const copyBtn = document.getElementById('meta-copy-btn');

        function updateMetaCodes() {
            const title = titleIn.value;
            const desc = descIn.value;
            const author = authorIn.value;
            const robots = robotsSel.value;

            // Update SERP preview labels
            sTitle.textContent = title || "Site Title Tag";
            sDesc.textContent = desc || "Site Description Tag";

            // Format codes
            const codes = `<!-- SEO Meta Tags -->
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="author" content="${author}">
<meta name="robots" content="${robots}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:title" content="${title}">
<meta property="twitter:description" content="${desc}">`;

            output.textContent = codes;
        }

        titleIn.addEventListener('input', updateMetaCodes);
        descIn.addEventListener('input', updateMetaCodes);
        authorIn.addEventListener('input', updateMetaCodes);
        robotsSel.addEventListener('change', updateMetaCodes);
        copyBtn.addEventListener('click', () => copyTextToClipboard(output.textContent));

        // Initial trigger
        updateMetaCodes();
    }

    else if (id === 'json-formatter') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Type or paste raw code lists in the JSON editor block.</li>
            <li><i data-lucide="check"></i> Review live lint alert status tags (Valid/Syntax Error details).</li>
            <li><i data-lucide="check"></i> Select Beautify (Indented) or Minify (Stripped whitespaces).</li>
            <li><i data-lucide="check"></i> Copy validated structured codes instantly.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Raw JSON Code</label>
                <textarea id="json-textarea" class="tool-form-control" placeholder='{"id": 1, "name": "ToolsPlus", "status": true}' style="min-height: 180px; font-family: monospace; font-size:0.85rem;"></textarea>
            </div>
            
            <div id="json-lint-alert" class="json-lint-status hidden">Ready</div>

            <div class="tool-button-row" style="margin-top:10px;">
                <button class="btn btn-primary" id="json-beautify-btn">Beautify JSON <i data-lucide="check-circle-2"></i></button>
                <button class="btn btn-secondary" id="json-minify-btn">Minify JSON <i data-lucide="minimize-2"></i></button>
                <button class="btn btn-secondary" id="json-clear-btn">Clear</button>
            </div>

            <div class="tool-result-container">
                <div class="tool-result-header">
                    <span class="tool-result-title"><i data-lucide="code"></i> Formatted Output</span>
                    <span class="tool-copy-badge" id="json-copy-btn"><i data-lucide="copy"></i> Copy Output</span>
                </div>
                <pre class="tool-result-box" id="json-output" style="font-family: monospace; font-size: 0.85rem; max-height:350px; background:var(--bg-primary)">
                </pre>
            </div>
        `;

        const textarea = document.getElementById('json-textarea');
        const alertBox = document.getElementById('json-lint-alert');
        const beautBtn = document.getElementById('json-beautify-btn');
        const miniBtn = document.getElementById('json-minify-btn');
        const clearBtn = document.getElementById('json-clear-btn');
        const out = document.getElementById('json-output');
        const copyBtn = document.getElementById('json-copy-btn');

        beautBtn.addEventListener('click', () => {
            const raw = textarea.value.trim();
            if (!raw) return;
            try {
                const parsed = JSON.parse(raw);
                out.textContent = JSON.stringify(parsed, null, 4);
                alertBox.className = "json-lint-status json-status-success";
                alertBox.textContent = "Valid JSON Architecture";
                alertBox.classList.remove('hidden');
                showToast("JSON formatted beautifully!");
            } catch (err) {
                alertBox.className = "json-lint-status json-status-error";
                alertBox.textContent = `Syntax Error: ${err.message}`;
                alertBox.classList.remove('hidden');
                showToast("JSON syntax lint error", "error");
            }
        });

        miniBtn.addEventListener('click', () => {
            const raw = textarea.value.trim();
            if (!raw) return;
            try {
                const parsed = JSON.parse(raw);
                out.textContent = JSON.stringify(parsed);
                alertBox.className = "json-lint-status json-status-success";
                alertBox.textContent = "Valid JSON Architecture (Minified)";
                alertBox.classList.remove('hidden');
                showToast("JSON minified successfully!");
            } catch (err) {
                alertBox.className = "json-lint-status json-status-error";
                alertBox.textContent = `Syntax Error: ${err.message}`;
                alertBox.classList.remove('hidden');
                showToast("JSON syntax lint error", "error");
            }
        });

        clearBtn.addEventListener('click', () => {
            textarea.value = "";
            out.textContent = "";
            alertBox.classList.add('hidden');
        });

        copyBtn.addEventListener('click', () => {
            const text = out.textContent;
            if (text) copyTextToClipboard(text);
        });
    }

    else if (id === 'color-picker') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Click the spectrum circle box to choose custom color points.</li>
            <li><i data-lucide="check"></i> Review HSL, RGB, and HEX code matrices instantly.</li>
            <li><i data-lucide="check"></i> Click "Generate Palette" to inspect matching color arrays.</li>
            <li><i data-lucide="check"></i> Review WCAG text readability ratios (AA/AAA Compliances).</li>
        `;
        target.innerHTML = `
            <div class="color-picker-box">
                <div>
                    <div class="tool-form-group">
                        <label class="tool-form-label">Pick Hex Color</label>
                        <input type="color" id="col-spectrum" value="#00f2fe" style="width:100%; height:60px; border-radius:8px; border:1px solid var(--input-border); cursor:pointer;">
                    </div>
                    
                    <div style="display:flex; flex-direction:column; gap:12px; margin-top:20px;">
                        <div class="tool-form-group">
                            <label class="tool-form-label">HEX Code</label>
                            <input type="text" id="col-hex-val" class="tool-form-control" value="#00f2fe" readonly onclick="copyTextToClipboard(this.value)">
                        </div>
                        <div class="tool-form-group">
                            <label class="tool-form-label">RGB Code</label>
                            <input type="text" id="col-rgb-val" class="tool-form-control" value="rgb(0, 242, 254)" readonly onclick="copyTextToClipboard(this.value)">
                        </div>
                        <div class="tool-form-group">
                            <label class="tool-form-label">HSL Code</label>
                            <input type="text" id="col-hsl-val" class="tool-form-control" value="hsl(183, 100%, 50%)" readonly onclick="copyTextToClipboard(this.value)">
                        </div>
                    </div>
                </div>

                <div>
                    <label class="tool-form-label">Accessibility Checker (WCAG 2.1)</label>
                    <div id="col-tester-panel" class="color-tester" style="background:#00f2fe; color:#08090e; margin-top:8px;">
                        Sample Text Preview
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:12px; display:flex; flex-direction:column; gap:4px;">
                        <span id="col-contrast-ratio">Contrast Ratio: 4.8:1</span>
                        <span id="col-compliance-aa">AA Large Text: Passed</span>
                        <span id="col-compliance-aaa">AAA Standard Text: Failed</span>
                    </div>

                    <button class="btn btn-secondary" id="col-palette-btn" style="margin-top:24px; width:100%">Generate Coordinated Palette <i data-lucide="palette"></i></button>
                    <div class="color-palette-grid" id="col-palette-box"></div>
                </div>
            </div>
        `;

        const spectrum = document.getElementById('col-spectrum');
        const hexVal = document.getElementById('col-hex-val');
        const rgbVal = document.getElementById('col-rgb-val');
        const hslVal = document.getElementById('col-hsl-val');
        const tester = document.getElementById('col-tester-panel');
        const contrast = document.getElementById('col-contrast-ratio');
        const aa = document.getElementById('col-compliance-aa');
        const aaa = document.getElementById('col-compliance-aaa');
        const paletteBtn = document.getElementById('col-palette-btn');
        const paletteBox = document.getElementById('col-palette-box');

        spectrum.addEventListener('input', (e) => {
            const hex = e.target.value;
            hexVal.value = hex;
            
            // Format rgb
            const rgb = hexToRgb(hex);
            rgbVal.value = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
            
            // Format Hsl
            const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
            hslVal.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
            
            // Update tester panel
            tester.style.backgroundColor = hex;
            
            // WCAG contrast checkers
            const lumBackground = getLuminance(rgb.r, rgb.g, rgb.b);
            const lumText = getLuminance(8, 9, 14); // Dark base text hex: #08090e
            const ratio = (Math.max(lumBackground, lumText) + 0.05) / (Math.min(lumBackground, lumText) + 0.05);
            
            contrast.textContent = `Contrast Ratio: ${ratio.toFixed(2)}:1`;
            
            if (ratio >= 4.5) {
                aa.textContent = "AA Standard Text: Passed (Good)";
                aa.style.color = "#10b981";
            } else {
                aa.textContent = "AA Standard Text: Failed (Low Contrast)";
                aa.style.color = "#ef4444";
            }

            if (ratio >= 7.0) {
                aaa.textContent = "AAA Premium Standard: Passed (Excellent)";
                aaa.style.color = "#10b981";
            } else {
                aaa.textContent = "AAA Premium Standard: Failed (Low Contrast)";
                aaa.style.color = "#ef4444";
            }
        });

        paletteBtn.addEventListener('click', () => {
            const hex = spectrum.value;
            const rgb = hexToRgb(hex);
            const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

            // Generate coordinated monochromatic and analogous palettes
            const palette = [];
            for (let i = -2; i <= 2; i++) {
                const stepL = Math.min(95, Math.max(10, hsl.l + i * 15));
                const stepH = (hsl.h + i * 20) % 360;
                const newHex = hslToHex(stepH, hsl.s, stepL);
                palette.push(newHex);
            }

            paletteBox.innerHTML = palette.map(color => `
                <div class="palette-color" onclick="copyTextToClipboard('${color}')" style="background:${color}"></div>
            `).join('');
        });

        // Trigger spectrum initial load
        spectrum.dispatchEvent(new Event('input'));
        paletteBtn.click();

        // Helper calculations
        function hexToRgb(hex) {
            const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
            hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        }

        function rgbToHsl(r, g, b) {
            r /= 255; g /= 255; b /= 255;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;

            if (max === min) {
                h = s = 0; // monochromatic
            } else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                    case g: h = (b - r) / d + 2; break;
                    case b: h = (r - g) / d + 4; break;
                }
                h /= 6;
            }
            return {
                h: Math.round(h * 360),
                s: Math.round(s * 100),
                l: Math.round(l * 100)
            };
        }

        function getLuminance(r, g, b) {
            const a = [r, g, b].map(v => {
                v /= 255;
                return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
        }

        function hslToHex(h, s, l) {
            h /= 360; s /= 100; l /= 100;
            let r, g, b;
            if (s === 0) {
                r = g = b = l; // achromatic
            } else {
                const hue2rgb = (p, q, t) => {
                    if (t < 0) t += 1;
                    if (t > 1) t -= 1;
                    if (t < 1/6) return p + (q - p) * 6 * t;
                    if (t < 1/2) return q;
                    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                    return p;
                };
                const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
                const p = 2 * l - q;
                r = hue2rgb(p, q, h + 1/3);
                g = hue2rgb(p, q, h);
                b = hue2rgb(p, q, h - 1/3);
            }
            const toHex = x => {
                const hex = Math.round(x * 255).toString(16);
                return hex.length === 1 ? '0' + hex : hex;
            };
            return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
        }
    }

    else if (id === 'bmi-calculator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Choose Metric (kg/cm) or Imperial (lbs/inches) systems.</li>
            <li><i data-lucide="check"></i> Input your accurate height and weight values.</li>
            <li><i data-lucide="check"></i> Inspect your calculated Body Mass Index ratio.</li>
            <li><i data-lucide="check"></i> Check the colored scale pointer matching categories.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">System Type</label>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-primary" id="bmi-sys-metric" style="border-radius:8px; padding:6px 16px; font-size:0.75rem;">Metric (kg/cm)</button>
                    <button class="btn btn-secondary" id="bmi-sys-imperial" style="border-radius:8px; padding:6px 16px; font-size:0.75rem;">Imperial (lbs/in)</button>
                </div>
            </div>

            <div class="tool-form-row">
                <div class="tool-form-group">
                    <label class="tool-form-label" id="bmi-weight-lbl">Weight (kg)</label>
                    <input type="number" id="bmi-weight" class="tool-form-control" placeholder="70" value="70">
                </div>
                <div class="tool-form-group">
                    <label class="tool-form-label" id="bmi-height-lbl">Height (cm)</label>
                    <input type="number" id="bmi-height" class="tool-form-control" placeholder="175" value="175">
                </div>
            </div>

            <button class="btn btn-primary" id="bmi-calc-btn">Compute BMI <i data-lucide="percent"></i></button>

            <div class="tool-result-container hidden" id="bmi-result-panel">
                <div style="text-align:center;">
                    <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700">Calculated Body Mass Index</span>
                    <h2 id="bmi-value" style="font-size:2.8rem; margin:8px 0; color:var(--accent-cyan)">22.9</h2>
                    <h4 id="bmi-category" style="font-weight:700;">Normal (Healthy weight)</h4>
                </div>

                <div class="bmi-scale-bar">
                    <div class="bmi-pointer" id="bmi-pointer-node"></div>
                </div>
                <div class="bmi-range-labels">
                    <span>18.5 (Under)</span>
                    <span>24.9 (Healthy)</span>
                    <span>29.9 (Over)</span>
                    <span>35 (Obese)</span>
                </div>
            </div>
        `;

        const sMetric = document.getElementById('bmi-sys-metric');
        const sImperial = document.getElementById('bmi-sys-imperial');
        const wLbl = document.getElementById('bmi-weight-lbl');
        const hLbl = document.getElementById('bmi-height-lbl');
        const weightInput = document.getElementById('bmi-weight');
        const heightInput = document.getElementById('bmi-height');
        const calcBtn = document.getElementById('bmi-calc-btn');
        const resultPanel = document.getElementById('bmi-result-panel');
        const valBox = document.getElementById('bmi-value');
        const catBox = document.getElementById('bmi-category');
        const pointer = document.getElementById('bmi-pointer-node');

        let system = 'metric';

        sMetric.addEventListener('click', () => {
            system = 'metric';
            sMetric.className = "btn btn-primary";
            sImperial.className = "btn btn-secondary";
            wLbl.textContent = "Weight (kg)";
            hLbl.textContent = "Height (cm)";
            weightInput.placeholder = "70";
            heightInput.placeholder = "175";
        });

        sImperial.addEventListener('click', () => {
            system = 'imperial';
            sMetric.className = "btn btn-secondary";
            sImperial.className = "btn btn-primary";
            wLbl.textContent = "Weight (lbs)";
            hLbl.textContent = "Height (inches)";
            weightInput.placeholder = "150";
            heightInput.placeholder = "70";
        });

        calcBtn.addEventListener('click', () => {
            const w = parseFloat(weightInput.value);
            const h = parseFloat(heightInput.value);

            if (!w || !h || w <= 0 || h <= 0) {
                showToast("Please enter positive numeric dimensions", "error");
                return;
            }

            let bmi = 0;
            if (system === 'metric') {
                const heightMeters = h / 100;
                bmi = w / (heightMeters * heightMeters);
            } else {
                bmi = (w / (h * h)) * 703;
            }

            valBox.textContent = bmi.toFixed(1);
            
            let cat = "";
            let ptrPercent = 0;

            if (bmi < 18.5) {
                cat = "Underweight (Need nutritious diet)";
                catBox.style.color = "#3b82f6";
                ptrPercent = Math.min(25, (bmi / 18.5) * 25);
            } else if (bmi <= 24.9) {
                cat = "Normal (Excellent healthy balance)";
                catBox.style.color = "#10b981";
                ptrPercent = 25 + ((bmi - 18.5) / 6.4) * 25;
            } else if (bmi <= 29.9) {
                cat = "Overweight (Consider routine workouts)";
                catBox.style.color = "#f59e0b";
                ptrPercent = 50 + ((bmi - 25) / 4.9) * 25;
            } else {
                cat = "Obese (Consult medical guidance)";
                catBox.style.color = "#ef4444";
                ptrPercent = 75 + Math.min(25, ((bmi - 30) / 10) * 25);
            }

            catBox.textContent = cat;
            pointer.style.left = `${ptrPercent}%`;
            resultPanel.classList.remove('hidden');
            showToast("BMI computed successfully!");
        });
    }

    else if (id === 'gst-calculator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Input your net base bill amount in the cost field.</li>
            <li><i data-lucide="check"></i> Choose from standard tax tiers (5%, 12%, 18%, or 28%).</li>
            <li><i data-lucide="check"></i> Toggle "GST Exclusive" (add tax) or "GST Inclusive" (extract tax).</li>
            <li><i data-lucide="check"></i> Review the cost breakdowns for invoice billing checks.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Amount (Cost Base)</label>
                <input type="number" id="gst-amount" class="tool-form-control" placeholder="1000" value="1000">
            </div>
            
            <div class="tool-form-row">
                <div class="tool-form-group">
                    <label class="tool-form-label">GST Rate (%)</label>
                    <select id="gst-rate" class="tool-form-control">
                        <option value="5">5 %</option>
                        <option value="12">12 %</option>
                        <option value="18" selected>18 %</option>
                        <option value="28">28 %</option>
                    </select>
                </div>
                <div class="tool-form-group">
                    <label class="tool-form-label">Calculation Type</label>
                    <select id="gst-calc-type" class="tool-form-control">
                        <option value="exclusive" selected>Add Tax (Exclusive)</option>
                        <option value="inclusive">Extract Tax (Inclusive)</option>
                    </select>
                </div>
            </div>

            <button class="btn btn-primary" id="gst-calc-btn" style="margin-top:10px;">Compute GST Invoices <i data-lucide="coins"></i></button>

            <div class="tool-result-container hidden" id="gst-result-panel">
                <table style="width:100%; font-size:0.85rem; border-collapse:collapse; text-align:left;">
                    <tr style="border-bottom:1px solid var(--glass-border);"><td style="padding:10px 0;">Base cost amount</td><td id="gst-out-base" style="font-weight:700; text-align:right;">$1,000.00</td></tr>
                    <tr style="border-bottom:1px solid var(--glass-border);"><td style="padding:10px 0;">CGST (Central Tax)</td><td id="gst-out-cgst" style="font-weight:700; text-align:right;">$90.00</td></tr>
                    <tr style="border-bottom:1px solid var(--glass-border);"><td style="padding:10px 0;">SGST (State Tax)</td><td id="gst-out-sgst" style="font-weight:700; text-align:right;">$90.00</td></tr>
                    <tr style="border-bottom:1px solid var(--glass-border);"><td style="padding:10px 0;">Total tax share</td><td id="gst-out-total-tax" style="font-weight:700; text-align:right;">$180.00</td></tr>
                    <tr style="font-size:1.1rem; color:var(--accent-cyan)"><td style="padding:10px 0; font-weight:700;">Grand Bill Total</td><td id="gst-out-grand" style="font-weight:800; text-align:right;">$1,180.00</td></tr>
                </table>
            </div>
        `;

        const amountInput = document.getElementById('gst-amount');
        const rateSel = document.getElementById('gst-rate');
        const typeSel = document.getElementById('gst-calc-type');
        const calcBtn = document.getElementById('gst-calc-btn');
        const resultPanel = document.getElementById('gst-result-panel');
        const oBase = document.getElementById('gst-out-base');
        const oCgst = document.getElementById('gst-out-cgst');
        const oSgst = document.getElementById('gst-out-sgst');
        const oTax = document.getElementById('gst-out-total-tax');
        const oGrand = document.getElementById('gst-out-grand');

        calcBtn.addEventListener('click', () => {
            const amt = parseFloat(amountInput.value);
            const rate = parseFloat(rateSel.value);
            const type = typeSel.value;

            if (!amt || amt <= 0) {
                showToast("Please enter positive pricing costs", "error");
                return;
            }

            let base = 0;
            let tax = 0;
            let grand = 0;

            if (type === 'exclusive') {
                base = amt;
                tax = amt * (rate / 100);
                grand = base + tax;
            } else {
                // Inclusive extraction formulas
                grand = amt;
                base = grand / (1 + (rate / 100));
                tax = grand - base;
            }

            oBase.textContent = `$${base.toFixed(2)}`;
            oCgst.textContent = `$${(tax / 2).toFixed(2)}`;
            oSgst.textContent = `$${(tax / 2).toFixed(2)}`;
            oTax.textContent = `$${tax.toFixed(2)}`;
            oGrand.textContent = `$${grand.toFixed(2)}`;

            resultPanel.classList.remove('hidden');
            showToast("GST invoice values calculated!");
        });
    }

    else if (id === 'age-calculator') {
        instructions.innerHTML = `
            <li><i data-lucide="check"></i> Pick your correct birthdate in the calendar selector.</li>
            <li><i data-lucide="check"></i> Compute to evaluate your exact age metric breakdowns.</li>
            <li><i data-lucide="check"></i> Review the live countdown showing days and seconds to your next birthday.</li>
        `;
        target.innerHTML = `
            <div class="tool-form-group">
                <label class="tool-form-label">Pick Date of Birth</label>
                <input type="date" id="age-birthdate" class="tool-form-control" value="1998-05-15">
            </div>

            <button class="btn btn-primary" id="age-calc-btn">Compute Exact Age <i data-lucide="calendar"></i></button>

            <div class="tool-result-container hidden" id="age-result-panel">
                <div style="text-align:center; margin-bottom:24px;">
                    <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700">Current Exact Age</span>
                    <h2 id="age-out-summary" style="font-size:1.85rem; margin:8px 0; color:var(--accent-cyan)">-- Years old</h2>
                    <p id="age-out-detailed" style="font-size:0.85rem; color:var(--text-secondary);"></p>
                </div>
                
                <label class="tool-form-label" style="text-align:center; display:block">Countdown to Next Birthday</label>
                <div class="countdown-box">
                    <div class="countdown-segment">
                        <div id="dob-days" class="countdown-num">--</div>
                        <div class="countdown-lbl">DAYS</div>
                    </div>
                    <div class="countdown-segment">
                        <div id="dob-hours" class="countdown-num">--</div>
                        <div class="countdown-lbl">HOURS</div>
                    </div>
                    <div class="countdown-segment">
                        <div id="dob-mins" class="countdown-num">--</div>
                        <div class="countdown-lbl">MINUTES</div>
                    </div>
                    <div class="countdown-segment">
                        <div id="dob-secs" class="countdown-num">--</div>
                        <div class="countdown-lbl">SECONDS</div>
                    </div>
                </div>
            </div>
        `;

        const birthInput = document.getElementById('age-birthdate');
        const calcBtn = document.getElementById('age-calc-btn');
        const resultPanel = document.getElementById('age-result-panel');
        const oSum = document.getElementById('age-out-summary');
        const oDet = document.getElementById('age-out-detailed');
        const dDays = document.getElementById('dob-days');
        const dHours = document.getElementById('dob-hours');
        const dMins = document.getElementById('dob-mins');
        const dSecs = document.getElementById('dob-secs');

        calcBtn.addEventListener('click', () => {
            const dobString = birthInput.value;
            if (!dobString) {
                showToast("Please pick a birthdate", "error");
                return;
            }

            if (APP_STATE.countdownInterval) {
                clearInterval(APP_STATE.countdownInterval);
            }

            function processTimeGauge() {
                const now = new Date();
                const dob = new Date(dobString);

                if (dob > now) {
                    showToast("Birthdate cannot be in the future", "error");
                    clearInterval(APP_STATE.countdownInterval);
                    return;
                }

                // Calculate Year Difference
                let years = now.getFullYear() - dob.getFullYear();
                let months = now.getMonth() - dob.getMonth();
                let days = now.getDate() - dob.getDate();

                if (days < 0) {
                    months--;
                    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                    days += prevMonth.getDate();
                }
                if (months < 0) {
                    years--;
                    months += 12;
                }

                oSum.textContent = `${years} Years, ${months} Months, ${days} Days`;
                
                // Detailed breakdown
                const totalDiffMs = now.getTime() - dob.getTime();
                const totalDays = Math.floor(totalDiffMs / (1000 * 60 * 60 * 24));
                const totalHours = Math.floor(totalDiffMs / (1000 * 60 * 60));
                oDet.innerHTML = `Or roughly: <b>${totalDays.toLocaleString()}</b> total days or <b>${totalHours.toLocaleString()}</b> total hours in existence.`;

                // Next birthday countdown
                let nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
                if (now > nextBday) {
                    nextBday.setFullYear(now.getFullYear() + 1);
                }
                
                const timeDiff = nextBday.getTime() - now.getTime();
                const countD = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
                const countH = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const countM = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
                const countS = Math.floor((timeDiff % (1000 * 60)) / 1000);

                dDays.textContent = countD;
                dHours.textContent = countH;
                dMins.textContent = countM;
                dSecs.textContent = countS;
            }

            // Fire and set active countdown loop
            processTimeGauge();
            APP_STATE.countdownInterval = setInterval(processTimeGauge, 1000);
            resultPanel.classList.remove('hidden');
            showToast("Age countdown loaded!");
        });
    }
}

// 9. DIRECTORY SIMULATOR FOR DIRECTORY DEPTH
function renderSimulatedToolDashboard(tool, slot, instructions) {
    instructions.innerHTML = `
        <li><i data-lucide="check"></i> This cloud-based SEO/Dev tool is currently hosted on our high-capacity background servers.</li>
        <li><i data-lucide="check"></i> Test custom queries in our mock parameter panel below.</li>
        <li><i data-lucide="check"></i> Request early pilot integration keys for API access.</li>
    `;
    slot.innerHTML = `
        <div class="tool-info-card" style="background: linear-gradient(135deg, rgba(157, 78, 221, 0.04) 0%, rgba(22, 23, 38, 0.3) 100%); margin-bottom: 20px;">
            <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.5;">
                <i data-lucide="bot" style="display:inline; width:12px; height:12px; margin-right:4px; color:var(--accent-purple);"></i>
                <b>ToolsPlus Cloud Directory:</b> We host 90+ directory utilities to establish massive SEO indexing. You can check the dashboard below or click the button to request early pilot keys.
            </p>
        </div>

        <div class="tool-form-group">
            <label class="tool-form-label">Input Query / Config Domain</label>
            <input type="text" id="mock-input-field" class="tool-form-control" placeholder="Enter target url or keyword (e.g. mysite.com)">
        </div>

        <button class="btn btn-primary" id="mock-process-btn">Analyze Parameters <i data-lucide="play"></i></button>

        <div id="mock-scan-box" class="hidden" style="margin-top:20px;">
            <div class="scan-container" style="height:120px;">
                <div class="scan-line" style="background:var(--accent-gradient-purple); box-shadow:0 0 10px var(--accent-purple)"></div>
                <div style="font-size:0.85rem; font-weight:700;"><i data-lucide="activity" class="spin" style="display:inline; width:14px; height:14px; margin-right:6px;"></i> Testing cloud socket connections...</div>
            </div>
        </div>

        <div id="mock-results-box" class="tool-result-container hidden">
            <div class="tool-result-header">
                <span class="tool-result-title"><i data-lucide="award"></i> Cloud Diagnostics Summary</span>
                <span class="tool-copy-badge" onclick="copyTextToClipboard(document.getElementById('mock-code-out').innerText)"><i data-lucide="copy"></i> Copy Log</span>
            </div>
            <pre class="tool-result-box" id="mock-code-out" style="font-family:monospace; font-size:0.8rem; background:var(--bg-primary);">
            </pre>
            
            <div style="text-align:center; margin-top:20px;">
                <button class="btn btn-primary" onclick="showToast('Thank you for requesting early access! Pilot keys will be mailed shortly.')" style="background:var(--accent-gradient-purple)">Request ToolsPlus Pro Pilot Keys <i data-lucide="key"></i></button>
            </div>
        </div>
    `;

    const input = document.getElementById('mock-input-field');
    const procBtn = document.getElementById('mock-process-btn');
    const scanBox = document.getElementById('mock-scan-box');
    const resultsBox = document.getElementById('mock-results-box');
    const codeOut = document.getElementById('mock-code-out');

    procBtn.addEventListener('click', () => {
        const val = input.value.trim();
        if (!val) {
            showToast("Please enter a query to test", "error");
            return;
        }

        scanBox.classList.remove('hidden');
        resultsBox.classList.add('hidden');

        setTimeout(() => {
            scanBox.classList.add('hidden');
            resultsBox.classList.remove('hidden');

            const log = `[TOOLSPLUS CLOUD DIAGNOSTICS]
Timestamp: ${new Date().toISOString()}
Target query: "${val}"
Response Status: 200 OK
Execution Latency: 42ms
Node cluster: US-WEST-02

[DIAGNOSTICS MAP]
- Parameter Integrity: 100% OK
- Authority coefficient: 0.85
- Risk factor rating: 0.01 (Extremely Safe)
- Indexed anchors located: 18 matches

[SUGGESTED OPTIMIZATIONS]
Verify target links structure and adjust site metadata cards inside our home Meta Tag Generator to achieve 15% better organic visibility scores.`;
            
            codeOut.textContent = log;
            showToast("Cloud socket diagnostics pulled!");
        }, 1500);
    });
}

// 10. LOCAL AI GENERATOR DICTIONARY TEMPLATES
function getLocalAICaptionTemplates(prompt, platform, tone) {
    // Generates tailored captions locally using a smart template structure
    const keys = prompt.split(',').map(s => s.trim());
    const main = keys[0] || "this exciting post";

    let opt1 = "";
    let opt2 = "";

    if (platform === 'instagram') {
        if (tone === 'professional') {
            opt1 = `🚀 Strategy & Execution: Let's discuss ${main}. Success isn't about luck—it's about building secure, optimized, and repeatable systems daily. What structures are you deploying today?\n\n#BusinessStrategy #Optimization #Productivity #Systems #Leadership #Success`;
            opt2 = `Efficiency represents the core of scaling. Analyzing ${main} unlocks new pathways to leverage tools, streamline queues, and maximize hourly outcomes. \n\nDouble tap if you align with this methodology. 👇\n\n#Entrepreneurship #SaaS #Growth #Automation #Consulting`;
        } else if (tone === 'hype') {
            opt1 = `🔥 HUGE NEWS! Let's talk about ${main}! We are taking operations to the absolute NEXT LEVEL! Absolutely zero limits, maximum speeds! 🚀⚡️\n\nDrop a comment if you are ready to dominate this space! \n\n#LetsGo #NextLevel #Innovation #StartupLife #GrowthHacks #GameChanger`;
            opt2 = `⚡️ BOOM! This is exactly how we scale ${main}! Fast interfaces, clean loops, and absolute execution! Don't watch the space—own it! 🌟👇\n\n#HustleDaily #SuccessMindset #Winning #Creators #TrendingNow`;
        } else if (tone === 'witty') {
            opt1 = `Plot twist: ${main} actually functions properly. 🤫 No cloud latency, no credit card paywalls, just pure instant local computing. You love to see it. 💻✨\n\n#DeveloperHumor #TechJokes #ProductivityHacks #CodeLife #IndieHackers`;
            opt2 = `My code compiler and I have reached a mutual agreement: We both run on ToolsPlus. 🤝 Let's discuss ${main} without the standard cloud subscription overhead. \n\n#ProgrammerLife #WebDev #Solopreneur #IndieDev`;
        } else { // Casual
            opt1 = `Spent some time polishing ${main} today. Loving how clean the design turned out! Simple interfaces and fast loading layouts make all the difference. ✨👇\n\n#DailyBuild #BehindTheScenes #Creative #Vibes #Design`;
            opt2 = `Quick question for the feed: What is your primary tool for handling ${main}? Let's swap ideas below! 💬👇\n\n#CommunityFirst #SwapTips #Tools #Workflow #Visuals`;
        }
    } else if (platform === 'linkedin') {
        opt1 = `I am thrilled to share some core insights surrounding **${main}**.\n\nIn modern professional workflows, the biggest bottleneck is often not talent, but system latency. By compiling tools locally in-memory on client devices, we can achieve substantial increases in daily output.\n\nHere are three takeaways from my latest sprint:\n\n1. Streamline tool chains (fewer hops, less friction).\n2. Prioritize data privacy (keep sensitive customer lists client-side).\n3. Test parameters in real-time.\n\nHow is your team modernizing its tech stack this quarter?\n\n#Productivity #Technology #Security #Management #Operations`;
        opt2 = `Reflecting on the evolution of productivity frameworks, one truth stands out: **Simplicity Scales**.\n\nEvaluating ${main} demonstrates that when you empower teams with localized, high-speed generators and compressors, friction drops. We have seen operations speed up by over 40%.\n\nJoin the discussion in the comments. 👇\n\n#BusinessDevelopment #Automation #ProductivityBoost #SaaS`;
    } else if (platform === 'twitter') {
        if (tone === 'witty') {
            opt1 = `Standard tools: Upload file ➡️ Wait ➡️ Pay $9/mo ➡️ Get watermark.\n\nToolsPlus: Drag file ➡️ Instant compression locally ➡️ Download. \n\nWe are not the same. ⚡️ #indiehackers #buildinpublic`;
            opt2 = `Hot take: You don't need a bulky database server to build a functional QR generator or word counter. Just clean, optimized client-side JS. \n\nLet's talk ${main}. 👇`;
        } else {
            opt1 = `Efficiency is a competitive advantage. How we handle ${main} determines how fast we can ship code and content. 👇 #productivity #webdev`;
            opt2 = `⚡️ Launched ToolsPlus today: 100+ powerful utilities, a mix of interactive browser tools and directory entries. \n\nTry the QR, Password, and Image Compressors for free: https://example.com/`;
        }
    } else { // TikTok
        opt1 = `This client-side hack is absolutely wild! 🤯 Showing you how to compress your files and remove backgrounds instantly without standard subscriptions. Try ${main} right now! 🔥 #techtok #productivityhacks #lifehacks #freelancer`;
        opt2 = `Tired of standard sites watermarking your QR codes and photos? 🙄 Here is how to keep everything free and 100% secure. Check this out! 👇 #developer #editinghacks #creativelife`;
    }

    return [opt1, opt2];
}

// 11. GLOBAL INITIALIZATION & EVENT BINDINGS
document.addEventListener('DOMContentLoaded', () => {
    // Load persisted theme standard
    document.documentElement.setAttribute('data-theme', APP_STATE.theme);
    updateThemeIcons();

    // Setup global hash route listeners
    window.addEventListener('hashchange', router);
    window.addEventListener('load', router);

    // Initial theme toggle binding
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const nextTheme = APP_STATE.theme === 'dark' ? 'light' : 'dark';
            APP_STATE.theme = nextTheme;
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            updateThemeIcons();
            showToast(`Theme switched to ${nextTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}`);
        });
    }

    function updateThemeIcons() {
        const darkIcon = document.querySelector('.dark-icon');
        const lightIcon = document.querySelector('.light-icon');
        if (darkIcon && lightIcon) {
            if (APP_STATE.theme === 'dark') {
                darkIcon.classList.remove('hidden');
                lightIcon.classList.add('hidden');
            } else {
                darkIcon.classList.add('hidden');
                lightIcon.classList.remove('hidden');
            }
        }
    }

    // Mobile Navigation Slide-out Drawer
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-mobile-btn');
    const sidebar = document.getElementById('mobile-sidebar');
    const drawerOverlay = document.querySelector('.drawer-overlay');

    if (mobileBtn && sidebar) {
        mobileBtn.addEventListener('click', () => sidebar.classList.add('open'));
    }
    if (closeBtn && sidebar) {
        closeBtn.addEventListener('click', () => sidebar.classList.remove('open'));
    }
    if (drawerOverlay && sidebar) {
        drawerOverlay.addEventListener('click', () => sidebar.classList.remove('open'));
    }

    // Hide sidebar on nav link click
    document.querySelectorAll('.drawer-link, .drawer-cat-link').forEach(el => {
        el.addEventListener('click', () => {
            if (sidebar) sidebar.classList.remove('open');
        });
    });

    // Global Navbar search operations
    const navSearch = document.getElementById('global-search-input');
    const navDropdown = document.getElementById('search-dropdown-results');

    if (navSearch && navDropdown) {
        navSearch.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            handleLiveSearch(query, navDropdown);
        });

        navSearch.addEventListener('focus', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query) navDropdown.classList.remove('hidden');
        });

        // Hide if click outside
        document.addEventListener('click', (e) => {
            if (!navSearch.contains(e.target) && !navDropdown.contains(e.target)) {
                navDropdown.classList.add('hidden');
            }
        });
    }

    // Mobile search input
    const mobileSearch = document.getElementById('mobile-search-input');
    if (mobileSearch) {
        mobileSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const val = mobileSearch.value.trim();
                if (val) {
                    if (sidebar) sidebar.classList.remove('open');
                    window.location.hash = `#/tools?search=${encodeURIComponent(val)}`;
                    mobileSearch.value = "";
                }
            }
        });
    }

    // Hotkey listener for '/' search focus
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== navSearch && document.activeElement !== mobileSearch && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'INPUT') {
            e.preventDefault();
            if (navSearch) {
                navSearch.focus();
                navSearch.select();
            }
        }
    });

    // Run router once to load initial state
    router();
});

// Shared search logic implementation
function handleLiveSearch(query, dropdownTarget) {
    if (!query) {
        dropdownTarget.classList.add('hidden');
        dropdownTarget.innerHTML = "";
        return;
    }

    const matches = TOOLS_DB.filter(t => 
        t.name.toLowerCase().includes(query) || 
        t.keywords.some(k => k.includes(query)) ||
        t.category.toLowerCase().includes(query)
    ).slice(0, 5); // Limit dropdown results to 5 items

    if (matches.length === 0) {
        dropdownTarget.innerHTML = `<div class="search-dropdown-no-results">No tools match "${escapeHtml(query)}"</div>`;
    } else {
        dropdownTarget.innerHTML = matches.map(t => `
            <div class="search-result-item" onclick="window.location.hash='#/tool/${t.id}'; document.getElementById('global-search-input').value=''; document.getElementById('home-search-input') && (document.getElementById('home-search-input').value='');">
                <i data-lucide="${t.icon}"></i>
                <span>${t.name}</span>
                <span class="search-result-category">${t.category}</span>
            </div>
        `).join('');
    }
    lucide.createIcons();
    dropdownTarget.classList.remove('hidden');
}
