import './Pagination.css';


export default function Pagination({
    currentPage,
    totalPages,
    setCurrentPage,
    
}) {
    return (
        <div className="pagination">
            <button
            disabled={currentPage === 1} 
            onClick={() =>{
                if ( currentPage >1){
                  setCurrentPage(currentPage - 1);
                }
            }}>
                Previous
            </button>

           <div className="pagination-pages">
            {Array.from({length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={currentPage === page ? 'active' : ''}
                    >
                        {page}
                    </button>
                )
            )}
            </div>

            <button
             disabled= {currentPage === totalPages} 
            onClick={() => {
                if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1);
            }
        }}
        > 
                Next
            </button> 
        </div> 
    )
}