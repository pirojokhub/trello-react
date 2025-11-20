import { useState } from "react";
import Card from "./Card";

function Column({
	name,
	cards,
	columnId,
	onChangeTitle,
	onDelete,
	onAdd,
	dragOverHandler,
	dragLeaveHandler,
	dragStartHandler,
	dragEndHandler,
	dragHandler,
}) {
	// console.log(card);
	const [isComposerOpen, setOpenComposer] = useState(false);
	const [composerText, setComposerText] = useState("");
	const isAdd = () => {
		if (!composerText.trim()) return null;
		onAdd(columnId, composerText);
		setComposerText("");
		setOpenComposer(false);
	};
	return (
		<section className="column" data-column-id={columnId}>
			<div className="column__header">
				<h2 className="column__title">{name}</h2>
				<ul className="column__cards">
					{cards.map((card) => (
						<Card
							key={card.id}
							card={card}
							columnData={{ id: columnId, cards }} // ВЕСЬ МАССИВ
							name={card.title}
							cardId={card.id}
							columnId={columnId}
							onChangeTitle={onChangeTitle}
							onDelete={onDelete}
							dragOverHandler={dragOverHandler}
							dragLeaveHandler={dragLeaveHandler}
							dragStartHandler={dragStartHandler}
							dragEndHandler={dragEndHandler}
							dragHandler={dragHandler}
						/>
					))}
				</ul>
				<div className="column__footer">
					<button
						className="column__add"
						onClick={() => setOpenComposer(true)}
					>
						＋ Add a card
					</button>
				</div>
				{isComposerOpen && (
					<div className="composer">
						<textarea
							className="composer__input"
							placeholder="Enter a title for this card..."
							value={composerText}
							onChange={(e) => setComposerText(e.target.value)}
						></textarea>

						<div className="composer__actions">
							<button
								className="composer__add"
								onClick={() => isAdd()}
							>
								Add card
							</button>
							<button
								className="composer__cancel"
								onClick={() => setOpenComposer(false)}
							>
								Cancel
							</button>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
export default Column;
