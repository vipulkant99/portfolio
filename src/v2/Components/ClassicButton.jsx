import ColorBurst from "../../common/ColorBurst";
import { useVersionSwitch } from "../../common/useVersionSwitch";
import { VERSION_ONE } from "../../util/version";

// The way back to version 1: a small stack of paper cards
function ClassicButton() {
  const { burstCenter, openFrom } = useVersionSwitch(VERSION_ONE);

  return (
    <>
      <button
        type="button"
        className="classic-button"
        aria-label="Open the classic version of this site"
        disabled={Boolean(burstCenter)}
        onClick={(event) => openFrom(event.currentTarget)}
      >
        <i />
        <i />
        <b>Classic</b>
      </button>
      {burstCenter && <ColorBurst to={VERSION_ONE} center={burstCenter} />}
    </>
  );
}

export default ClassicButton;
