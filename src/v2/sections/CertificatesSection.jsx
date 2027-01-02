import { certificates } from "../../util/constants";
import GlideRows from "../Components/GlideRows";
import LogoTile from "../Components/LogoTile";

function CertificatesSection() {
  return (
    <>
      <h2>Certifications</h2>
      <GlideRows>
        {certificates.map(({ name, issuer, logo }) => (
          <div key={name} className="row">
            <LogoTile src={logo} />
            <h3>{name}</h3>
            <p>{issuer}</p>
          </div>
        ))}
      </GlideRows>
    </>
  );
}

export default CertificatesSection;
