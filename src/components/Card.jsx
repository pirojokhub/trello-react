import { useState } from "react";
import MoalalEdit from "./child/ModalEdit";

function Card({
	name,
	columnData,
	card,
	onChangeTitle,
	columnId,
	cardId,
	onDelete,
	dragOverHandler,
	dragLeaveHandler,
	dragStartHandler,
	dragEndHandler,
	dragHandler,
}) {
	const [isEdit, setIsEdit] = useState(false);
	const [currenTitle, setCurrenTitle] = useState(name);
	const [isMolals, setIsModals] = useState(false);

	const handleSave = () => {
		if (currenTitle) {
			onChangeTitle(currenTitle, cardId, columnId);
			setIsEdit(false);
		}
	};
	const handleEnter = (e) => {
		if (e.key === "Enter") {
			handleSave();
		}
	};
	return (
		<>
			<li
				className="card"
				data-card-id="card-1"
				draggable={true}
				onDragOver={(e) => {
					e.preventDefault();
					e.currentTarget.classList.add("hovered");
					dragOverHandler(e);
				}}
				onDragLeave={(e) => {
					e.currentTarget.classList.remove("hovered");
					dragLeaveHandler(e);
				}}
				onDragStart={(e) => {
					dragStartHandler(e, columnData, card);
				}}
				onDragEnd={(e) => {
					dragEndHandler(e);
				}}
				onDrop={(e) => {
					e.currentTarget.classList.remove("hovered");
					dragHandler(e, columnData, card);
				}}
			>
				<div className="card__body" draggable={false}>
					<div className="card__title">{name}</div>
				</div>
				<div className="card__actions">
					<button
						className="card__action card__action--edit"
						aria-label="edit"
						onClick={() => setIsEdit(true)}
					>
						✎
					</button>
					<button
						className="card__action card__action--delete"
						aria-label="delete"
						onClick={() => onDelete(columnId, cardId)}
					>
						✕
					</button>
				</div>
			</li>
			{isEdit && (
				<MoalalEdit
					value={currenTitle}
					setCurrenTitle={setCurrenTitle}
					handleEnter={handleEnter}
					handleSave={handleSave}
					close={() => setIsModals(false)}
					isMolals={isMolals}
				/>
			)}
		</>
	);
}
export default Card;
