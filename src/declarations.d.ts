// Allow CSS and CSS module imports (used by expo web target)
declare module '*.css';
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}
