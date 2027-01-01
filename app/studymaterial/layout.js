// Wraps every semester and course page so their links, lists and Drive
// previews pick up the shared `.study` styles in styles/globals.css.
export default function StudyMaterialLayout({ children }) {
  return <div className="study pt-8">{children}</div>;
}
