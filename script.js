document.addEventListener('DOMContentLoaded', () => {
    const productForm = document.getElementById('product-form');
    const productTableBody = document.getElementById('product-table-body');
    const formTitle = document.getElementById('form-title');
    const btnSave = document.getElementById('btn-save');
    
    // Elementos del Modal
    const modal = document.getElementById('product-modal');
    const btnOpenModal = document.getElementById('btn-open-modal');
    const btnCancel = document.getElementById('btn-cancel');
    const closeButton = document.querySelector('.close-button');

    // Cargar productos al iniciar
    fetchProducts();

    // Abrir modal para agregar
    btnOpenModal.onclick = () => {
        resetForm();
        openModal();
    };

    // Cerrar modal
    btnCancel.onclick = closeModal;
    closeButton.onclick = closeModal;

    // Cerrar si hace clic fuera del modal
    window.onclick = (event) => {
        if (event.target == modal) {
            closeModal();
        }
    };

    function openModal() {
        modal.style.display = "block";
    }

    function closeModal() {
        modal.style.display = "none";
        resetForm();
    }

    // Evento para guardar o actualizar
    productForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const id = document.getElementById('product-id').value;
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const precio = document.getElementById('precio').value;
        const stock = document.getElementById('stock').value;

        const productData = { nombre, descripcion, precio, stock };
        
        let url = 'api.php';
        let method = 'POST';

        if (id) {
            productData.id = id;
            method = 'PUT';
        }

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });

            const result = await response.json();
            
            if (result.message) {
                alert(result.message);
                closeModal();
                fetchProducts();
            } else {
                alert(result.error || 'Error al procesar la solicitud');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error de conexión con el servidor');
        }
    });

    // Función para obtener productos
    async function fetchProducts() {
        try {
            const response = await fetch('api.php');
            const products = await response.json();
            renderProducts(products);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // Función para mostrar productos en la tabla
    function renderProducts(products) {
        productTableBody.innerHTML = '';
        
        products.forEach(product => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${product.id}</td>
                <td>${product.nombre}</td>
                <td>${product.descripcion}</td>
                <td>S/ ${parseFloat(product.precio).toFixed(2)}</td>
                <td>${product.stock}</td>
                <td class="actions-cell">
                    <button class="btn-edit" onclick="editProduct(${product.id})">Editar</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Eliminar</button>
                </td>
            `;
            productTableBody.appendChild(tr);
        });
    }

    // Función para resetear el formulario
    function resetForm() {
        productForm.reset();
        document.getElementById('product-id').value = '';
        formTitle.innerText = 'Agregar Producto';
        btnSave.innerText = 'Guardar Producto';
    }

    // Funciones globales
    window.editProduct = async (id) => {
        try {
            const response = await fetch(`api.php?id=${id}`);
            const product = await response.json();
            
            document.getElementById('product-id').value = product.id;
            document.getElementById('nombre').value = product.nombre;
            document.getElementById('descripcion').value = product.descripcion;
            document.getElementById('precio').value = product.precio;
            document.getElementById('stock').value = product.stock;
            
            formTitle.innerText = 'Editar Producto';
            btnSave.innerText = 'Actualizar Producto';
            
            openModal();
        } catch (error) {
            console.error('Error:', error);
        }
    };

    window.deleteProduct = async (id) => {
        if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            try {
                const response = await fetch(`api.php?id=${id}`, {
                    method: 'DELETE'
                });
                const result = await response.json();
                
                if (result.message) {
                    alert(result.message);
                    fetchProducts();
                } else {
                    alert(result.error);
                }
            } catch (error) {
                console.error('Error:', error);
            }
        }
    };
});
