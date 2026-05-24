function CodeInput({ code, onCodeChange, language }) {
  return (
    <label className="code-editor">
      <span>Código</span>
      <textarea
        value={code}
        onChange={(event) => onCodeChange(event.target.value)}
        placeholder={`Pega aquí tu código en ${language}...`}
        spellCheck="false"
      />
    </label>
  );
}

export default CodeInput;
