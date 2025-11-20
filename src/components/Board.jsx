import Column from "./Column";

function Board({
	isColumns,
	onChangeTitle,
	onDelete,
	onAdd,
	dragOverHandler,
	dragLeaveHandler,
	dragStartHandler,
	dragEndHandler,
	dragHandler,
}) {
	// console.log(column);
	console.log(isColumns);
	return (
		<main className="board">
			<div className="board__inner">
				{isColumns.map((c) => (
					<Column
						key={c.id}
						name={c.title}
						cards={c.cards}
						columnId={c.id}
						onChangeTitle={onChangeTitle}
						onDelete={onDelete}
						onAdd={onAdd}
						dragOverHandler={dragOverHandler}
						dragLeaveHandler={dragLeaveHandler}
						dragStartHandler={dragStartHandler}
						dragEndHandler={dragEndHandler}
						dragHandler={dragHandler}
					/>
				))}
			</div>
		</main>
	);
}
export default Board;
