import { useState } from "react";

const InputField = ({ type, placeholder, icon, value, onChange }) => {
  // State to toggle password visibility
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  return (
    <div className="input-wrapper">
      <i className="material-symbols-rounded input-icon">{icon}</i>

      <input
        type={isPasswordShown ? "text" : type}
        placeholder={placeholder}
        className="input-field"
        required
        value={value} // Controlled input
        onChange={onChange} // Handle input change
      />

      {type === "password" && (
        <button
          type="button"
          className="eye-icon"
          onClick={() => setIsPasswordShown((prevState) => !prevState)}
          aria-label={isPasswordShown ? "Hide password" : "Show password"}
        >
          <i className="material-symbols-rounded">
            {isPasswordShown ? "visibility" : "visibility_off"}
          </i>
        </button>
      )}
    </div>
  );
};

export default InputField;
