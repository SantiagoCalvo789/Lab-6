function ModeSelector({ modes, mode, onModeChange }) {
  return (
    <label className="field-group">
      <span>Modo de análisis</span>
      <select value={mode} onChange={(event) => onModeChange(event.target.value)}>
        {modes.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

export default ModeSelector;
