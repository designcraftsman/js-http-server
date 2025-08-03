import * as net from 'net';

let server = net.createServer({allowHalfOpen: true});

function newConnection(socket){
	
	console.log("new connection",socket.remoteAddress,socket.remotePort);

	socket.on('end',()=>{
		console.log("EOF reached !");
	});

	socket.on('data',(data)=>{
		console.log("Data received:",data.toString());
		socket.write(data);

		if(data.includes('q')){
			socket.end();
		}
	});
}

server.on('connection',newConnection);

server.on('error',()=>{
	console.log("Server Error");
});


server.listen({host:'127.0.0.1',port:8080});
