function ExpenseCard({
  title,
  amount,
  icon: Icon,
  color,
  background,
  statusText,
  statusIcon: StatusIcon,
  statusColor,
}) {
  return (
    <div className="expense-card">
      <div className="expense-card-header">
        <p>{title}</p>
        <div
          className="expense-card-icon"
          style={{
            color: color,
            backgroundColor: background,
          }}
        >
          <Icon size={22} />
        </div>
      </div>
      <h2>
        ₹
        {amount.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </h2>
      <div className="expense-card-status" style={{ color: statusColor }}>
        {StatusIcon && <StatusIcon size={13} />}

        <span>{statusText}</span>
      </div>
    </div>
  );
}

export default ExpenseCard;
