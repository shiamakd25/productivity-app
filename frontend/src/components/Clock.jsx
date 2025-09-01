import React from "react";
import { useState, useEffect } from "react";

function Clock() {
	const [time, setTime] = useState(new Date());

	useEffect(() => {
		const tickInterval = setInterval(() => {
			setTime(new Date());
		}, 1000);
		return () => clearInterval(tickInterval);
	}, []);

	const formatTime = time.toLocaleTimeString("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: true,
	});

	return (
		<div>
			<h1>Time:</h1>
			<p>{formatTime}</p>
		</div>
	);
}

export default Clock;
