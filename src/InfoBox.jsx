function InfoBox({ title, value }) {
  return (
    <div className="infoBox">
      <div className="infoTitle">{title}</div>
      <div className="infoValue">{value}</div>
    </div>
  );
}

export default InfoBox;
