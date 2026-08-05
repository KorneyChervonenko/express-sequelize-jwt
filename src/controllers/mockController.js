import { StatusCodes } from 'http-status-codes';

function mockResponse200(req, res) {
	const routePath = req.route?.path;
	const method = req.method;
	const responseParts = [
		`route: "${routePath}"`,
		`method: ${method}`,
		`query: ${JSON.stringify(req.query)}`,
		`params: ${JSON.stringify(req.params)}`,
		`body: ${JSON.stringify(req.body)}`,
	];
	const responseMessage = responseParts.join('\n');
	console.log(responseMessage);

	let htmlStr = '<h1>Response</h1>';
	htmlStr += responseParts.map((part) => `<p>${part}</p>`).join('');
	return res.status(StatusCodes.OK).send(htmlStr);
}

export { mockResponse200 };
