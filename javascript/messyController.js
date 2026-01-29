function handleRequest(req, res, next, a, b, c) {
    if (req) {
        if (req.user) {
            if (req.user.isAdmin) {
                for (let i = 0; i < 10; i++) {
                    console.log(i);
                }
            }
        }
    }
}
