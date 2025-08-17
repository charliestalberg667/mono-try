export default {
  name: 'code',
  title: 'Code Block',
  type: 'object',
  fields: [
    {
      name: 'code',
      title: 'Code',
      type: 'text',
      description: 'The actual code',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'language',
      title: 'Language',
      type: 'string',
      options: {
        list: [
          {title: 'JavaScript', value: 'javascript'},
          {title: 'TypeScript', value: 'typescript'},
          {title: 'JSX', value: 'jsx'},
          {title: 'TSX', value: 'tsx'},
          {title: 'HTML', value: 'html'},
          {title: 'CSS', value: 'css'},
          {title: 'SCSS', value: 'scss'},
          {title: 'JSON', value: 'json'},
          {title: 'Python', value: 'python'},
          {title: 'Java', value: 'java'},
          {title: 'C++', value: 'cpp'},
          {title: 'C#', value: 'csharp'},
          {title: 'Go', value: 'go'},
          {title: 'Rust', value: 'rust'},
          {title: 'PHP', value: 'php'},
          {title: 'Ruby', value: 'ruby'},
          {title: 'Swift', value: 'swift'},
          {title: 'Kotlin', value: 'kotlin'},
          {title: 'Shell', value: 'shell'},
          {title: 'SQL', value: 'sql'},
          {title: 'YAML', value: 'yaml'},
          {title: 'Markdown', value: 'markdown'},
          {title: 'Plain Text', value: 'text'}
        ],
        layout: 'dropdown'
      },
      initialValue: 'javascript'
    },
    {
      name: 'filename',
      title: 'Filename (optional)',
      type: 'string',
      description: 'e.g., index.js, styles.css, etc.'
    },
    {
      name: 'highlightedLines',
      title: 'Highlight Lines',
      type: 'array',
      of: [{type: 'number'}],
      description: 'Which lines to highlight (e.g., [1, 2, 3])'
    }
  ],
  preview: {
    select: {
      title: 'filename',
      subtitle: 'language',
      code: 'code'
    },
    prepare(selection: any) {
      const {title, subtitle, code} = selection;
      const preview = code ? code.split('\n')[0] : 'No code';
      return {
        title: title || 'Untitled',
        subtitle: `${subtitle || 'code'} | ${preview}`,
        media: '📄'
      };
    }
  }
};
