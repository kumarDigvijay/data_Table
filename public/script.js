$(document).ready(function () {
    $('#userTable').DataTable({
        ajax: {
            url: "http://localhost:3000/api/users",
            dataSrc: 'data'
        },
        columns: [
            {
                data: null,
                title: 'S.No.',
                render: function (data, type, row, meta) {
                    return meta.row + 1
                }
            },
            { data: 'name' },
            { data: 'email' },
            { data: 'age' },
            {
                data: '_id',
                render: function (data, type, row) {
                    return `
                    <button onclick="viewUser('${data}')">View</button>
                    <button onclick="updateUser('${data}')">Update</button>
                    <button onclick="deleteUser('${data}')">Delete</button>
                    `
                }
            }
        ],
        layout: {
            topStart: {
                buttons: ['excelHtml5', 'pdfHtml5', 'csvHtml5', 'copyHtml5']
            }
        }
    });
})


// 2nd
// $('#userTable').DataTable({
//     ajax: {
//         url: "http://localhost:3000/api/users",
//         dataSrc: 'data'
//     },
//     columns: [
//         { data: 'name' },
//         { data: 'email' },
//         { data: 'age' },
//         {
//             data: '_id',
//             render: function (data, type, row) {
//                 return `
//                 <button onclick="viewUser('${data}')">View</button>
//                 <button onclick="updateUser('${data}')">Update</button>
//                 <button onclick="deleteUser('${data}')">Delete</button>
//                 `
//             }
//         }
//     ],
//     dom: 'Bfrtip',   // 👈 yeh important hai (B = Buttons, f = filter, r = processing, t = table, i = info, p = pagination)
//     buttons: [
//         'copyHtml5',
//         'csvHtml5',
//         'excelHtml5',
//         'pdfHtml5',
//         'print'
//     ]
// });


// 3rd
{/* <script> */ }
// $(document).ready(function () {
//     $('#userTable').DataTable({
//         ajax: {
//             url: "http://localhost:3000/api/users",
//             dataSrc: 'data'
//         },
//         columns: [
//             { data: 'name' },
//             { data: 'email' },
//             { data: 'age' },
//             {
//                 data: '_id',
//                 render: function (data, type, row) {
//                     return `
//                     <button onclick="viewUser('${data}')">View</button>
//                     <button onclick="updateUser('${data}')">Update</button>
//                     <button onclick="deleteUser('${data}')">Delete</button>
//                     `
//                 }
//             }
//         ],
//         dom: 'Bfrtip',   // 👈 ye line buttons ko activate karta hai
//         buttons: ['copy','pdf','excel','csv'] // 👈 sirf Copy button dikhane ke liye
//     });
// });
// </script>
