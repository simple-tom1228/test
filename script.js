function calculateIntensity() {
    // エラー表示をクリア
    const errorDiv = document.getElementById('error');
    errorDiv.classList.add('hidden');
    errorDiv.textContent = '';

    // 入力値を取得
    const age = parseInt(document.getElementById('age').value);
    const restingHR = parseInt(document.getElementById('restingHR').value);
    const exerciseHR = parseInt(document.getElementById('exerciseHR').value);

    // バリデーション
    if (!age || !restingHR || !exerciseHR) {
        showError('すべての項目を入力してください');
        return;
    }

    if (age < 1 || age > 120) {
        showError('年齢は1〜120の範囲で入力してください');
        return;
    }

    if (restingHR < 30 || restingHR > 200) {
        showError('安静時心拍数は30〜200の範囲で入力してください');
        return;
    }

    if (exerciseHR < 30 || exerciseHR > 220) {
        showError('運動時心拍数は30〜220の範囲で入力してください');
        return;
    }

    // カルボーネン法による計算
    // 最大心拍数 = 220 - 年齢
    const maxHR = 220 - age;

    // 予備心拍数 = 最大心拍数 - 安静時心拍数
    const reserveHR = maxHR - restingHR;

    // 運動強度(%) = ((運動時心拍数 - 安静時心拍数) / 予備心拍数) × 100
    const intensity = ((exerciseHR - restingHR) / reserveHR) * 100;

    // バリデーション: 運動時心拍数が安静時心拍数より低い場合
    if (exerciseHR < restingHR) {
        showError('運動時心拍数は安静時心拍数より高い値を入力してください');
        return;
    }

    // バリデーション: 運動時心拍数が最大心拍数を超える場合
    if (exerciseHR > maxHR) {
        showError(`運動時心拍数が推定最大心拍数(${maxHR} bpm)を超えています。入力値を確認してください`);
        return;
    }

    // 結果を表示
    displayResults(maxHR, reserveHR, intensity);
}

function displayResults(maxHR, reserveHR, intensity) {
    // 結果を表示
    document.getElementById('maxHR').textContent = `${maxHR} bpm`;
    document.getElementById('reserveHR').textContent = `${reserveHR} bpm`;
    document.getElementById('intensity').textContent = `${intensity.toFixed(1)}%`;

    // 運動強度レベルを判定
    const intensityLevelDiv = document.getElementById('intensityLevel');
    let levelText = '';
    let levelClass = '';

    if (intensity < 50) {
        levelText = '軽い運動';
        levelClass = 'low';
    } else if (intensity < 60) {
        levelText = '脂肪燃焼ゾーン';
        levelClass = 'low';
    } else if (intensity < 70) {
        levelText = '有酸素運動ゾーン';
        levelClass = 'moderate';
    } else if (intensity < 80) {
        levelText = '無酸素運動ゾーン';
        levelClass = 'moderate';
    } else if (intensity < 90) {
        levelText = '高強度トレーニング';
        levelClass = 'high';
    } else {
        levelText = '最大努力（短時間のみ推奨）';
        levelClass = 'high';
    }

    intensityLevelDiv.textContent = levelText;
    intensityLevelDiv.className = `intensity-level ${levelClass}`;

    // 結果セクションを表示
    document.getElementById('result').classList.remove('hidden');

    // 結果までスクロール（スマホ対応）
    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');

    // 結果を非表示
    document.getElementById('result').classList.add('hidden');
}

// Enterキーで計算を実行
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calculateIntensity();
            }
        });
    });
});
