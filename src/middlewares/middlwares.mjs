export function logRequests(req, res, next) {
  console.log(`${new Date().toISOString()} - ${req.method} request to ${req.url}`);
  next();
}

export function validateUserInput(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).send('Missing required fields: email and password');
  }
  next();
}

export function bookAccess(req, res, next) {
  console.log('BOOK ACCESS req.user:', req.user);
  console.log('BOOK ACCESS role:', req.user?.role);

  if (req.user?.role !== 'admin') {
    return res.status(403).send('Forbidden');
  }
  next();
}




