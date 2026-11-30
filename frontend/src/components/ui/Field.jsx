// The app's standard form controls. `ref` is passed through with the other
// props (React 19), so react-hook-form's register() works unchanged.
const classes = (extra) => (extra ? `app-input ${extra}` : 'app-input');

export function Input({ className, ...props }) {
  return <input className={classes(className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={classes(className)} {...props} />;
}

export function Select({ className, ...props }) {
  return <select className={classes(className)} {...props} />;
}
