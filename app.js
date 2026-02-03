document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('chaos-btn');
    const status = document.getElementById('status');

    btn.addEventListener('click', () => {
        status.textContent = "SYSTEM CRITICAL. CASCADE FAILURE IMMINENT.";
        status.style.color = "#ff3e3e";

        console.clear();
        console.log("%c FATAL SYSTEM EXCEPTION ", "background: #000; color: #ff0000; font-size: 24px; font-weight: 900; padding: 10px; border: 4px solid #ff0000;");

        const errorModules = [
            triggerAuthErrors,
            triggerNetworkErrors,
            triggerDbErrors,
            triggerLegacyErrors
        ];

        const queue = [...errorModules, ...errorModules, ...errorModules];

        queue.sort(() => Math.random() - 0.5).forEach((fn, index) => {
            setTimeout(() => {
                try {
                    fn();
                } catch (e) {
                    console.error(e);
                }
            }, index * 50);
        });

        setTimeout(() => {
            console.error("GlobalExceptionHandler: Heap out of memory (Allocated 4096MB, Used 4102MB)");
        }, queue.length * 50 + 200);
    });
});
