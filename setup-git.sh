#!/bin/bash
# Setup new git repository and make first commit

cd /Users/admin/dev/churchweb3

# Remove old git if it exists
echo "🗑️  Removing old git repository..."
rm -rf .git

# Initialize new git repository
echo "📦 Initializing new git repository..."
git init

# Add all files
echo "➕ Adding all files..."
git add .

# Make first commit
echo "💾 Creating first commit..."
git commit -m "Initial commit: Next.js church website with Decap CMS

- Removed Strapi CMS, converted to static content files
- Integrated Decap CMS for content management
- Content stored in content/ directory (markdown/JSON)
- All React components and styling preserved
- Admin interface at /admin for content editing"

echo ""
echo "✅ Git repository initialized and first commit created!"
echo ""
echo "📤 To push to a remote repository, run:"
echo "   git remote add origin <your-repo-url>"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "Or if you already have a remote:"
echo "   git remote add origin <your-repo-url>"
echo "   git push -u origin main"


