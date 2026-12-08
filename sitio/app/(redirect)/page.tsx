export const metadata = {
  title: "Alejandro Vélez",
  other: { refresh: "0; url=/es/" },
};

export default function Redirect() {
  return (
    <p style={{ padding: 24 }}>
      <a href="/es/">Español</a> · <a href="/en/">English</a>
      <script dangerouslySetInnerHTML={{ __html: `(navigator.language||"es").startsWith("en")?location.replace("/en/"):location.replace("/es/")` }} />
    </p>
  );
}
