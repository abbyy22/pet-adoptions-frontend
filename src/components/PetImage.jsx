import { useState } from "react";

export default function PetImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="pet-image-placeholder" aria-hidden="true">
        <span className="material-symbols-outlined icon-2xl">pets</span>
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} />;
}
