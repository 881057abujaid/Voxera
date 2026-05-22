const Input = ({ type = "text", placeholder, value, onChange, name }) => {
    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full h-14 rounded-2xl bg-zinc-900/80 border border-zinc-800 px-5 text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-violet-500 transition-colors"
        />
    );
};

export default Input;