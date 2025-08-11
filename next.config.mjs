import createMDX from '@next/mdx';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';

const withMDX = createMDX({
    extension: /\.mdx?$/,
    // Prevent @mdx-js/react provider in server components
    options: {
        providerImportSource: null,
        // Parse YAML frontmatter and remove it from the rendered body
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter]
    }
});

const nextConfig = {
    reactStrictMode: true,
    pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
    images: { unoptimized: true },
    experimental: { typedRoutes: true }
};

export default withMDX(nextConfig);
