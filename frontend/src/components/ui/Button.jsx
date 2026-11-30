import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'app-btn-primary',
  secondary: 'app-btn-secondary',
  danger:
    'inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors',
};

/** The app's standard button. Pass `to` to get a router link styled the same. */
export default function Button({ variant = 'primary', className = '', type = 'button', to, ...props }) {
  const classes = [VARIANTS[variant], className].filter(Boolean).join(' ');
  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type={type} className={classes} {...props} />;
}
