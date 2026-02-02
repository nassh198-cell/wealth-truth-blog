
// 1. JSON-LD Component (SEO)
export const jsonLdScript = (title: string, description: string, datePublished: string, imageUrl: string) => {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "image": imageUrl,
        "author": {
            "@type": "Person",
            "name": "NoteBook 호랭이",
            "url": "https://horangi.money/about"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Horangi Wealth Truth",
            "logo": {
                "@type": "ImageObject",
                "url": "https://horangi.money/logo.png"
            }
        },
        "datePublished": datePublished,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://horangi.money/series/wealth-truth"
        }
    };
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
};
