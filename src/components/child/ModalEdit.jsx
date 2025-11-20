import ReactDOM from "react-dom";
import "./modal.scss";
const modalsEdits = document.getElementById("modals-edit");
function ModalEdit({ value, setCurrenTitle, handleEnter, handleSave, close }) {
	return ReactDOM.createPortal(
		<div className="edit-popup edit-popup--open">
			<div className="edit-popup__backdrop" onClick={close}></div>

			<div className="edit-popup__panel">
				<h3 className="edit-popup__heading">Edit card</h3>

				<form className="edit-popup__form" noValidate>
					<label className="edit-popup__label">
						<span className="edit-popup__label-text">Title</span>

						<input
							className="edit-popup__input"
							type="text"
							value={value}
							onChange={(e) => setCurrenTitle(e.target.value)}
							onKeyDown={handleEnter}
							autoFocus
						/>
					</label>

					<div className="edit-popup__controls">
						<button
							type="button"
							className="edit-popup__btn edit-popup__btn--save"
							onClick={handleSave}
						>
							Save
						</button>

						{/* <button
							type="button"
							className="edit-popup__btn edit-popup__btn--cancel"
							onClick={close}
						>
							Cancel
						</button> */}
					</div>
				</form>

				<button className="edit-popup__close" onClick={close}>
					✕
				</button>
			</div>
		</div>,
		modalsEdits
	);
}

export default ModalEdit;
