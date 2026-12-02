import { useState } from 'react';

const MAX_IMAGE_WIDTH = 1600;
const MIN_IMAGE_WIDTH = 200;
const IMG_SIZE_STEP = 100;
const DEFAULT_IMAGE_WIDTH = 1000;

function Image() {
  const [images, setImages] = useState([
    { id: 1, width: DEFAULT_IMAGE_WIDTH },
  ]);

  const handleAddImage = () => {
    setImages((prevImages) => [
      ...prevImages,
      { id: Date.now(), width: DEFAULT_IMAGE_WIDTH },
    ]);
  };

  const handleIncreaseImage = () => {
    setImages((prevImages) => {
      if (prevImages.length === 0) return prevImages;
      const lastIndex = prevImages.length - 1;
      const lastImg = prevImages[lastIndex];

      if (lastImg.width + IMG_SIZE_STEP > MAX_IMAGE_WIDTH) {
        return prevImages;
      }

      return prevImages.map((img, index) =>
        index === lastIndex ? { ...img, width: img.width + IMG_SIZE_STEP } : img
      );
    });
  };

  const handleDecreaseImage = () => {
    setImages((prevImages) => {
      if (prevImages.length === 0) return prevImages;
      const lastIndex = prevImages.length - 1;
      const lastImg = prevImages[lastIndex];

      if (lastImg.width - IMG_SIZE_STEP < MIN_IMAGE_WIDTH) {
        return prevImages;
      }

      return prevImages.map((img, index) =>
        index === lastIndex ? { ...img, width: img.width - IMG_SIZE_STEP } : img
      );
    });
  };

  const handleRemoveImage = () => {
    setImages((prevImages) => prevImages.slice(0, -1));
  };

  return (
    <div>
      <div className="image-container" id="image-container">
        {images.map((img) => (
          <a
            key={img.id}
            href= "https://miskrada-ks.gov.ua/"
            title="Натисніть, щоб перейти на сайт міста"
          >
            <img src={`${import.meta.env.BASE_URL}image.jpg`} alt="Херсон" width={img.width} />
          </a>
        ))}
      </div>

      <div className="buttons-container">
        <button id="add-image" onClick={handleAddImage}>
          Додати
        </button>
        <button id="increase-image" onClick={handleIncreaseImage}>
          Збільшити
        </button>
        <button id="decrease-image" onClick={handleDecreaseImage}>
          Зменшити
        </button>
        <button id="remove-image" onClick={handleRemoveImage}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;