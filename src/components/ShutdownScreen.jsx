import './ShutdownScreen.css';

const ShutdownScreen = ({ onPowerOn }) => {
  return (
    <div className="shutdown-screen" onDoubleClick={onPowerOn}>
      <div className="shutdown-content">
        <div className="power-icon">⏻</div>
        <p className="shutdown-message">Double click to turn on</p>
      </div>
    </div>
  );
};

export default ShutdownScreen;
