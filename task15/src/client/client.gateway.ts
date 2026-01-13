import { 
  ConnectedSocket,
  MessageBody, 
  OnGatewayConnection, 
  OnGatewayDisconnect, 
  SubscribeMessage, 
  WebSocketGateway, 
  WebSocketServer 
} from '@nestjs/websockets';

import { Socket,Server } from 'socket.io';
import { ClientService } from './client.service';

@WebSocketGateway(3001,{cors:'*'}) //creates a websocket server http://localhost:3001
export class ClientGateway implements OnGatewayConnection,OnGatewayDisconnect{

  @WebSocketServer() server:Server; //gives acess to socket.io
  constructor(private readonly clientService: ClientService) {}

  handleConnection(client: Socket) { //runs when a user connects  //Socket represents one user
    console.log("connected to",client.id)
    client.broadcast.emit("user-joined",{    //client.broadcast.emit(event,message)
      message:`${client.id} joined the chat`
    })
  }

  handleDisconnect(client: Socket) { //runs when a user disconnects
    console.log("disconnect",client.id)
    client.broadcast.emit("user-exit",{
      message:`${client.id} left the chat`
    })
  }

  @SubscribeMessage('message') //listens events from the clients
  async handleMessage(@MessageBody() data: { username: string; message: string},@ConnectedSocket() client: Socket):Promise<void>{
    const savedMessage = await this.clientService.create(
      data.username,
      data.message,
    );

    // Optional: Emit the saved message back to all connected clients
    this.server.emit('receiveMessage', savedMessage)
    
  }

  
}
