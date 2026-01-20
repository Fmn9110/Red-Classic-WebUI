$(document).ready(function() {
	$(".message_body").not(":first").hide();
	$(".message_head").click(function() {
		$(this).next(".message_body").slideToggle(500);
		return false;
	});


	// 只显示最近的消息
	$(".show_recent_only").click(function() {
		$(".message_body").not(":lt(5)").slideUp(500);
		$(this).hide();
		$(".show_all_message").show();
		return false;
	});

});

function sendMessage() {
	var message = document.getElementById('message_input').value;
	var timestamp = new Date().toLocaleTimeString();


	var newMessage = document.createElement('li');
	newMessage.innerHTML = '<p class="message_head"><cite>匿名：</cite> <span class="timestamp">' + timestamp +
		'</span></p><div class="message_body"><p>' + message + '</p></div>';


	var messageList = document.querySelector('.message_list');
	messageList.insertBefore(newMessage, messageList.firstChild);


	document.getElementById('message_input').value = '';


	document.getElementById('timestamp').textContent = timestamp;

	if (messageList.children.length > 9) {
		messageList.removeChild(messageList.lastChild);
	}
}

document.addEventListener('DOMContentLoaded', function() {
	var timestamp = new Date().toLocaleTimeString();
	document.getElementById('timestamp').textContent = timestamp;
});