import { useEffect, useRef, useState } from "react";
import QrScanner from "qr-scanner";
import { useNavigate } from "react-router-dom";
import { useAccess } from "../../hooks/AccesProvider";

const QrReader = () => {
	const scanner = useRef<QrScanner>();
	const videoEl = useRef<HTMLVideoElement>(null);
	const qrBoxEl = useRef<HTMLDivElement>(null);
	const [qrOn, setQrOn] = useState<boolean>(true);
	const navigate = useNavigate();
	const { setHasAccess } = useAccess();


	const onScanSuccess = (result: QrScanner.ScanResult) => {
		console.log(result);
		const qrData = result?.data;

		if (qrData === '/ontime/register-qr') {
			
			navigate(qrData);
		} else {
			console.log("QR code does not contain the expected path.");
		}
	};

	const onScanFail = (err: string | Error) => {
		console.log(err);
		setHasAccess(false);
		return;
	};

	useEffect(() => {
		if (videoEl.current && !scanner.current) {
			scanner.current = new QrScanner(videoEl.current, onScanSuccess, {
				onDecodeError: onScanFail,
				preferredCamera: "environment",
				highlightScanRegion: true,
				highlightCodeOutline: true,
				overlay: qrBoxEl.current || undefined,
			});

			scanner.current.start()
				.then(() => setQrOn(true))
				.catch((err) => {
					console.error("Failed to start QR scanner:", err);
					setQrOn(false);
				});
		}

		return () => {
			if (scanner.current) {
				scanner.current.stop();
			}
		};
	}, []);

	useEffect(() => {
		if (!qrOn) {
			alert(
				"Camera is blocked or not accessible. Please allow camera in your browser permissions and reload."
			);
		}
	}, [qrOn]);

	return (
		<div className="qr-reader">
			<video ref={videoEl} />
			<div ref={qrBoxEl} className="qr-box">
				<img
					src='/assets/qr-frame.svg'
					alt="Qr Frame"
					className="qr-frame"
				/>
			</div>
		</div>
	);
};

export default QrReader;
