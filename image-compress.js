(function () {
  'use strict';
  // Compress on the user's device before a file is sent to GitHub.
  window.preparePortfolioImage = async function (file) {
    let bitmap, url;
    try {
      if (window.createImageBitmap) bitmap = await createImageBitmap(file);
      else {
        url = URL.createObjectURL(file);
        bitmap = await new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve(image);
          image.onerror = () => reject(new Error('无法读取图片：' + file.name));
          image.src = url;
        });
      }
      const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('设备无法处理图片：' + file.name);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.84));
      if (!blob) throw new Error('图片压缩失败：' + file.name);
      // Some browsers do not support WebP encoding and return PNG instead.
      if (blob.type !== 'image/webp' || (scale === 1 && blob.size >= file.size)) return {blob:file, type:file.type};
      return {blob, type:blob.type};
    } finally {
      if (bitmap && bitmap.close) bitmap.close();
      if (url) URL.revokeObjectURL(url);
    }
  };
})();
