import { basePath } from "@/lib/paths";

export const metadata = {
  title: "יפן בגליל",
  // Static-friendly redirect — works on GitHub Pages
  other: {
    "http-equiv": "refresh",
  },
};

export default function RootRedirect() {
  const target = `${basePath}/he/`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var l=(navigator.language||"he").slice(0,2).toLowerCase();var locales=["he","en","ja"];var pick=locales.indexOf(l)>=0?l:"he";location.replace(${JSON.stringify(basePath)}+"/"+pick+"/");})();`,
        }}
      />
      <div style={{ padding: 32, fontFamily: "system-ui" }}>
        <p>Redirecting… / מעביר אותך… / 移動中…</p>
        <p>
          <a href={`${basePath}/he/`}>עברית</a> · <a href={`${basePath}/en/`}>English</a> · <a href={`${basePath}/ja/`}>日本語</a>
        </p>
      </div>
    </>
  );
}
