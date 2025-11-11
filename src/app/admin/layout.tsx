export const metadata = {
  title: 'Content Manager',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link href="/admin/config.yml" type="text/yaml" rel="cms-config-url" />
      <style dangerouslySetInnerHTML={{
        __html: `
          nav,
          footer {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
        `
      }} />
      <div style={{ margin: 0, padding: 0, minHeight: '100vh', width: '100%' }}>
        {children}
      </div>
    </>
  );
}

