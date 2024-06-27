interface Props {
  onClick: () => void;
  children: string;
}

const FeedButton = ({ onClick, children }: Props) => {
  return (
    <button type="button" className="btn custom-button" onClick={onClick} style={{ height: '50px' }}>
      {children}
    </button>
  );
};

export default FeedButton;
