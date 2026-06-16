function showSaveAuthModal() {
  uni.showModal({
    title: "需要相册权限",
    content: "请允许保存到相册，才能下载解析后的内容。",
    confirmText: "去设置",
    success: (res) => {
      if (res.confirm) {
        uni.openSetting({});
      }
    },
  });
}

function download(url: string) {
  return new Promise<string>((resolve, reject) => {
    uni.downloadFile({
      url,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.tempFilePath);
          return;
        }
        reject(new Error("文件下载失败"));
      },
      fail: reject,
    });
  });
}

export async function saveVideo(url: string) {
  const tempFilePath = await download(url);
  return new Promise<void>((resolve, reject) => {
    uni.saveVideoToPhotosAlbum({
      filePath: tempFilePath,
      success: () => resolve(),
      fail: (error) => {
        showSaveAuthModal();
        reject(error);
      },
    });
  });
}

export async function saveImage(url: string) {
  const tempFilePath = await download(url);
  return new Promise<void>((resolve, reject) => {
    uni.saveImageToPhotosAlbum({
      filePath: tempFilePath,
      success: () => resolve(),
      fail: (error) => {
        showSaveAuthModal();
        reject(error);
      },
    });
  });
}

export async function saveImages(urls: string[]) {
  let successCount = 0;
  for (const url of urls) {
    await saveImage(url);
    successCount += 1;
  }
  return successCount;
}

