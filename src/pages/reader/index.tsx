import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { type TBook, getBook } from '/src/entities/book'

// import { Document, Page, pdfjs } from 'react-pdf';
// import "react-pdf/dist/Page/TextLayer.css";
// import "react-pdf/dist/Page/AnnotationLayer.css";

import * as pdfjs from 'pdfjs-dist'
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

import { CanvasLayer, Page, Pages, Root, TextLayer } from "@anaralabs/lector";
import "pdfjs-dist/web/pdf_viewer.css";



export function ReaderPage() {
	const { id } = useParams();
	const [book, setBook] = useState(null)
	const host = import.meta.env.VITE_BACK_HOST;

	const setBookAsync = async () => {
		setBook(await getBook(id));
	}

	useEffect(() => {

		setBookAsync();
	}, [])

	// const [numPages, setNumPages] = useState<number>();
	// const [pageNumber, setPageNumber] = useState<number>(1);

	// function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
	// 	setNumPages(numPages);
	// }

	return (
		// book ?
		// 	<Document file={`${host}/api/Asset/${book.file}`} onLoadSuccess={onDocumentLoadSuccess}>
		// 		{Array.from(new Array(numPages), (_el, index) => (
    //           <Page
    //             key={`page_${index + 1}`}
    //             pageNumber={index + 1}
    //           />
    //         ))}
	  //       {/*<Page pageNumber={pageNumber} />*/}
	  //     </Document>
		// : <></>

		book ?
			<Root
	      source={`${host}/api/Asset/${book.file}`}
	      className="w-full h-full border overflow-hidden rounded-lg"
	      loader={<div className="p-4">Loading...</div>}
	    >
	      <Pages className="p-4">
	        <Page>
	          <CanvasLayer />
	          <TextLayer />
	        </Page>
	      </Pages>
	    </Root>
		: <></>
	)
}