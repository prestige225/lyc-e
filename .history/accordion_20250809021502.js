
// Program Accordion
document.addEventListener('DOMContentLoaded', function() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const accordionContent = this.nextElementSibling;
            
            // Close all other accordions
            document.querySelectorAll('.accordion-content').forEach(content => {
                if (content !== accordionContent) {
                    content.classList.remove('open');
                    content.previousElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current accordion
            this.classList.toggle('active');
            accordionContent.classList.toggle('open');
            
            // Smooth scroll to opened accordion
            if (accordionContent.classList.contains('open')) {
                setTimeout(() => {
                    accordionItem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        });
    });
    
    // Open accordion if URL has hash
    if (window.location.hash) {
        const targetAccordion = document.querySelector(window.location.hash);
        if (targetAccordion && targetAccordion.classList.contains('program-accordion')) {
            const header = targetAccordion.querySelector('.accordion-header');
            const content = targetAccordion.querySelector('.accordion-content');
            
            header.classList.add('active');
            content.classList.add('open');
            
            setTimeout(() => {
                targetAccordion.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
});