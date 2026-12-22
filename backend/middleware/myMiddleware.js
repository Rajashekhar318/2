const myMiddleware = (req, res, next) =>
{
    if(req.body.name)
    {
        console.log("Name Received:", req.body.name);
        next();
    }
    else
    {
        res.send("Name not matched");
    }

};
export default myMiddleware;

