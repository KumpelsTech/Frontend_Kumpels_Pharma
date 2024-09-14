import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

interface MessagesManagementProps {
	initialMessages: string[];
}

const MessagesManagement: React.FC<MessagesManagementProps> = ({ initialMessages }) => {
	const [messages, setMessages] = useState<string[]>(initialMessages);
	const [newMessage, setNewMessage] = useState<string>('');

	const handleAddMessage = () => {
		if (newMessage.trim()) {
			setMessages([...messages, newMessage]);
			setNewMessage('');
		}
	};

	return (
		<div className='messages__content'>
			<section className='messages__content__history'>
				{messages.map((message, index) => (
					<p key={index}>{message}</p>
				))}
			</section>
			<div className='messages__content__controls'>
				<InputText
					value={newMessage}
					onChange={(e) => setNewMessage(e.target.value)}
					placeholder="Enter your message"
				/>
				<Button className='btn__message' label="Agregar mensaje" onClick={handleAddMessage} />
			</div>
		</div>
	);
};

export default MessagesManagement;