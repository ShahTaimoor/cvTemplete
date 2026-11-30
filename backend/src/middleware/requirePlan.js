// Must run after `protect`, which loads req.user with its subscription.
export const requirePlan = (plans, message) => (req, res, next) => {
  if (!plans.includes(req.user.subscription?.plan || 'free')) {
    return res.status(403).json({ message });
  }
  next();
};
